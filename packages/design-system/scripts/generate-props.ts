/**
 * Writes dist/props.json: the props of every component the root entry
 * exports, read from the public types with react-docgen-typescript and
 * grouped by component and compound part (`Tabs`, `TabsList`, ...). The docs
 * render it with <PropsTable>.
 *
 * DOM and ARIA attributes are left out, and props many components share
 * (Box layout, margin, padding, the escape hatches, ref) collapse into one
 * group each, so the tables list what's specific to a component.
 *
 * Adapted from johno/june@d22e27b3 packages/design-system/scripts/generate-props.ts.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { type PropItem, withCustomConfig } from "react-docgen-typescript";

const root = path.resolve(import.meta.dir, "..");

export type PropGroup = "box" | "margin" | "padding" | "escape-hatches" | "ref";

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  required: boolean;
  description: string;
}

export interface ComponentDoc {
  description: string;
  props: PropDoc[];
  groups: PropGroup[];
}

// Interfaces whose props collapse into a group.
const groupedInterfaces: Record<string, PropGroup> = {
  BaseBoxProps: "box",
  MarginProps: "margin",
  PaddingProps: "padding",
  EscapeHatchProps: "escape-hatches",
  RefAttributes: "ref",
};

const configPath = path.join(root, "tsconfig.build.json");
const program = ts.createProgram({
  rootNames: [path.join(root, "src/index.ts")],
  options: ts.parseJsonConfigFileContent(ts.readConfigFile(configPath, ts.sys.readFile).config, ts.sys, root).options,
});
const checker = program.getTypeChecker();
const index = program.getSourceFile(path.join(root, "src/index.ts"));
if (!index) throw new Error("src/index.ts is missing");
const indexSymbol = checker.getSymbolAtLocation(index);
const publicNames = new Set(indexSymbol ? checker.getExportsOfModule(indexSymbol).map((symbol) => symbol.name) : []);

const componentFiles = [...new Bun.Glob("src/components/**/*.tsx").scanSync(root)].map((file) => path.join(root, file));

const parser = withCustomConfig(configPath, {
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  savePropValueAsString: true,
});

/** Collapses long object literal types, such as Base UI's event details. */
function simplifyType(type: string): string {
  let result = "";
  let depth = 0;
  let start = 0;
  for (let i = 0; i < type.length; i++) {
    if (type[i] === "{") {
      if (depth === 0) start = i;
      depth++;
    } else if (type[i] === "}") {
      depth--;
      if (depth === 0) {
        const literal = type.slice(start, i + 1);
        result += literal.length > 40 ? "{ … }" : literal;
        continue;
      }
    }
    if (depth === 0) result += type[i];
  }
  return result.replace(/ \| undefined$/, "");
}

function typeOf(prop: PropItem): string {
  if (prop.name === "as") return "ElementType";
  if (prop.type.name === "enum" && Array.isArray(prop.type.value)) {
    return (prop.type.value as { value: string }[]).map((option) => option.value).join(" | ");
  }
  return simplifyType(prop.type.name);
}

function defaultOf(prop: PropItem): string | undefined {
  const value = prop.defaultValue?.value;
  if (value === undefined || value === null || value === "undefined") return;
  return String(value);
}

const declaredIn = (prop: PropItem) => prop.parent ?? prop.declarations?.[0];

// Checked at the end, so a renamed interface or a moved @types/react can't
// silently stop the filters working.
const matchedGroups = new Set<PropGroup>();
// DOM-looking props declared by a dependency rather than by the package.
const leaked: string[] = [];
const domProp = /^aria-|^(onClick|onKeyDown|onFocus|onBlur|onPointerDown|onMouseEnter|tabIndex|hidden|lang|dir|title)$/;

/** Box documents the shared layout props in full; other components link to it. */
const ownsGroups: Record<string, PropGroup[]> = { Box: ["box", "margin", "padding"] };

function documentComponent(name: string, props: Record<string, PropItem>) {
  const groups = new Set<PropGroup>();
  const docs: PropDoc[] = [];
  for (const prop of Object.values(props)) {
    const parent = declaredIn(prop);
    const group = prop.name === "ref" ? "ref" : parent && groupedInterfaces[parent.name];
    if (group) matchedGroups.add(group);
    if (group && !ownsGroups[name]?.includes(group)) {
      groups.add(group);
      continue;
    }
    if (parent?.fileName.includes("node_modules/@types/react")) {
      continue;
    }
    if (domProp.test(prop.name) && parent?.fileName.includes("node_modules")) {
      leaked.push(`${name}.${prop.name}`);
    }
    docs.push({
      name: prop.name,
      type: typeOf(prop),
      default: defaultOf(prop),
      required: prop.required,
      description: prop.description.trim(),
    });
  }
  docs.sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name));
  return { props: docs, groups: [...groups].sort() };
}

const components: Record<string, ComponentDoc> = {};
for (const doc of parser.parse(componentFiles)) {
  // Only public names: `TabsList` is exported, `Tabs.List` is its alias.
  if (!publicNames.has(doc.displayName)) continue;
  // Hooks such as useControlClassName are documented on their own pages.
  if (doc.displayName.startsWith("use")) continue;
  components[doc.displayName] = { description: doc.description.trim(), ...documentComponent(doc.displayName, doc.props) };
}

// Each group whose interface the package declares must have matched. (`ref`
// comes from @types/react, which the DOM-attribute check below guards.)
const declared = new Set(
  program
    .getSourceFiles()
    .filter((file) => file.fileName.startsWith(path.join(root, "src")))
    .flatMap((file) => file.statements)
    .filter((node) => ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node))
    .map((node) => node.name.text),
);
const unmatched = Object.entries(groupedInterfaces)
  .filter(([name, group]) => declared.has(name) && !matchedGroups.has(group))
  .map(([, group]) => group);
if (Object.keys(components).length > 0 && unmatched.length > 0) {
  throw new Error(`No props matched the ${unmatched.join(", ")} group(s). Was an interface in groupedInterfaces renamed?`);
}
// If @types/react moved, DOM and ARIA attributes would leak into the tables.
if (leaked.length > 0) {
  throw new Error(`DOM attributes reached props.json (${leaked.slice(0, 5).join(", ")}). Has @types/react moved?`);
}

const sorted = Object.fromEntries(Object.entries(components).sort(([a], [b]) => a.localeCompare(b)));
mkdirSync(path.join(root, "dist"), { recursive: true });
writeFileSync(path.join(root, "dist/props.json"), `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Wrote props for ${Object.keys(sorted).length} components`);
