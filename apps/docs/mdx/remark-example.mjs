// Adapted from johno/june@d22e27b3 apps/www/mdx/remark-example.mjs.
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { visit } from 'unist-util-visit'

const examplesDir = fileURLToPath(new URL('../examples/', import.meta.url))

const identifier = (name) => ({ type: 'Identifier', name })

/** `import <local> from "<source>"` as an MDX ESM node. */
function importDefault(local, source) {
  return {
    type: 'mdxjsEsm',
    value: `import ${local} from ${JSON.stringify(source)}`,
    data: {
      estree: {
        type: 'Program',
        sourceType: 'module',
        body: [
          {
            type: 'ImportDeclaration',
            specifiers: [{ type: 'ImportDefaultSpecifier', local: identifier(local) }],
            source: { type: 'Literal', value: source },
          },
        ],
      },
    },
  }
}

/** An attribute whose value is `<Component />`. */
function elementAttribute(name, component) {
  const element = {
    type: 'JSXElement',
    openingElement: {
      type: 'JSXOpeningElement',
      name: { type: 'JSXIdentifier', name: component },
      attributes: [],
      selfClosing: true,
    },
    closingElement: null,
    children: [],
  }
  return {
    type: 'mdxJsxAttribute',
    name,
    value: {
      type: 'mdxJsxAttributeValueExpression',
      value: `<${component} />`,
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [{ type: 'ExpressionStatement', expression: element }],
        },
      },
    },
  }
}

/**
 * Rewrites `<Example src="box/responsive.tsx" />` so the preview and the code
 * come from one file under apps/docs/examples: the file's default export
 * becomes `preview` and its text becomes `source`. `<Source src="..." />`
 * gets only the text, for files that are not components, such as scripts.
 */
export default function remarkExample() {
  return (tree, file) => {
    const imports = []

    visit(tree, 'mdxJsxFlowElement', (node) => {
      if (node.name === 'Source') {
        const src = node.attributes.find((attribute) => attribute.name === 'src')?.value
        if (typeof src !== 'string') file.fail('<Source> needs a string `src` under examples/', node)
        const source = readFileSync(path.join(examplesDir, src), 'utf8').trimEnd()
        node.attributes = [...node.attributes, { type: 'mdxJsxAttribute', name: 'source', value: source }]
        return
      }
      if (node.name !== 'Example') return
      const srcAttribute = node.attributes.find((attribute) => attribute.name === 'src')
      if (typeof srcAttribute?.value !== 'string') {
        file.fail('<Example> needs a string `src` under examples/, e.g. src="box/responsive.tsx"', node)
      }
      const filePath = path.join(examplesDir, srcAttribute.value)
      const source = readFileSync(filePath, 'utf8').trimEnd()
      let specifier = path.relative(path.dirname(file.path), filePath)
      if (!specifier.startsWith('.')) specifier = `./${specifier}`
      const local = `Example${imports.length}`

      imports.push(importDefault(local, specifier))
      node.attributes = [
        ...node.attributes,
        elementAttribute('preview', local),
        { type: 'mdxJsxAttribute', name: 'source', value: source },
      ]
    })

    tree.children.unshift(...imports)
  }
}
