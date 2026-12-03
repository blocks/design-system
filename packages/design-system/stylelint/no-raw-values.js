import stylelint from "stylelint";
import valueParser from "postcss-value-parser";

const {
  createPlugin,
  utils: { report, ruleMessages, validateOptions },
} = stylelint;

const ruleName = "ds/no-raw-values";

const messages = ruleMessages(ruleName, {
  length: (value) => `Use a --ds-* token instead of the raw length "${value}"`,
  time: (value) => `Use a --ds-duration-* token instead of "${value}"`,
  color: (value) => `Use a --ds-color-* token instead of the raw color "${value}"`,
  easing: (value) => `Use a --ds-easing-* token instead of "${value}"`,
  number: (prop, value) =>
    `Use a --ds-* token for ${prop} instead of the raw number "${value}"`,
  keyword: (prop, value) => `Use a --ds-* token for ${prop} instead of "${value}"`,
  foreignVar: (name) => `Only --ds-* tokens are allowed, not "${name}"`,
  media: (params) =>
    `Use @custom-media breakpoints such as (--ds-md) instead of "${params}"`,
});

// Lengths that must come from a token. Viewport and percentage units are
// layout fractions rather than design values, so they're allowed.
const tokenLengthUnits = new Set([
  "px", "rem", "em", "ch", "ex", "lh", "rlh", "pt", "pc", "cm", "mm", "q", "in",
]);
const timeUnits = new Set(["ms", "s"]);
const easingKeywords = new Set([
  "ease", "ease-in", "ease-out", "ease-in-out", "linear", "step-start", "step-end",
]);
const colorFunctions = new Set([
  "rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch", "color",
  "color-mix",
]);
const easingFunctions = new Set(["cubic-bezier", "steps", "linear"]);
// Properties whose unitless numbers are design values with a token category.
const tokenNumberProperties = new Set(["z-index", "font-weight", "line-height"]);
// Properties that must be a token (or a CSS-wide keyword) as a whole.
const tokenOnlyProperties = new Set(["font-family", "box-shadow"]);
const allowedKeywords = new Set([
  "inherit", "initial", "unset", "revert", "revert-layer", "none", "normal",
  "transparent", "currentcolor",
]);
// CSS named colors other than transparent and currentColor.
const namedColors = new Set(
  (
    "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond " +
    "blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue " +
    "cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey " +
    "darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon " +
    "darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet " +
    "deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen " +
    "fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew " +
    "hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon " +
    "lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey " +
    "lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey " +
    "lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine " +
    "mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue " +
    "mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose " +
    "moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid " +
    "palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink " +
    "plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon " +
    "sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey " +
    "snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white " +
    "whitesmoke yellow yellowgreen"
  ).split(" "),
);

function checkWord(node, prop) {
  const { value } = node;
  const lower = value.toLowerCase();
  if (value.startsWith("--")) return null;
  if (/^#[0-9a-f]{3,8}$/i.test(value)) return messages.color(value);
  if (namedColors.has(lower)) return messages.color(value);
  if (easingKeywords.has(lower) && /^(transition|animation)/.test(prop)) {
    return messages.easing(value);
  }
  const number = valueParser.unit(value);
  if (!number) return null;
  const unit = number.unit.toLowerCase();
  if (tokenLengthUnits.has(unit)) return messages.length(value);
  if (timeUnits.has(unit)) return messages.time(value);
  if (unit === "" && tokenNumberProperties.has(prop) && !["0", "1"].includes(value)) {
    return messages.number(prop, value);
  }
  return null;
}

// Vars Base UI sets at runtime on popups, positioners, tabs, toasts and
// collapsible panels. They
// describe layout measurements, not design values.
const baseUiRuntimeVars =
  /^--(anchor|available|positioner|popup|active-tab|toast|nested-dialogs|transform-origin|collapsible-panel)\b/;

function checkFunction(node) {
  const name = node.value.toLowerCase();
  if (name === "var") {
    const [first] = node.nodes;
    if (first && !first.value.startsWith("--ds-") && !baseUiRuntimeVars.test(first.value)) {
      return messages.foreignVar(first.value);
    }
  }
  if (colorFunctions.has(name)) return messages.color(valueParser.stringify(node));
  if (easingFunctions.has(name)) return messages.easing(valueParser.stringify(node));
  return null;
}

const rule = (primary) => (root, result) => {
  if (!validateOptions(result, ruleName, { actual: primary, possible: [true] })) return;

  root.walkDecls((decl) => {
    const prop = decl.prop.toLowerCase();
    if (prop.startsWith("--")) return;

    if (tokenOnlyProperties.has(prop)) {
      const value = decl.value.trim();
      if (!value.startsWith("var(--ds-") && !allowedKeywords.has(value.toLowerCase())) {
        report({ message: messages.keyword(prop, value), node: decl, result, ruleName, word: value });
      }
      return;
    }

    valueParser(decl.value).walk((node) => {
      let message = null;
      if (node.type === "word") message = checkWord(node, prop);
      if (node.type === "function") message = checkFunction(node);
      if (message) {
        report({ message, node: decl, result, ruleName, word: valueParser.stringify(node) });
      }
    });
  });

  root.walkAtRules("media", (atRule) => {
    if (/\d/.test(atRule.params)) {
      report({ message: messages.media(atRule.params), node: atRule, result, ruleName });
    }
  });
};

rule.ruleName = ruleName;
rule.messages = messages;
rule.meta = { url: "https://github.com/blocks/design-system/tree/main/packages/design-system/stylelint" };

export default createPlugin(ruleName, rule);
