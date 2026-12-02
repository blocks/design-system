import props from '@blocks/design-system/props.json'
import Link from 'next/link'

export interface PropDoc {
  name: string
  type: string
  default?: string
  required: boolean
  description: string
}

export interface ComponentDoc {
  description: string
  props: PropDoc[]
  groups: string[]
}

export const all = props as Record<string, ComponentDoc>

/** Where the props a component shares with Box are documented. */
export const groups: Record<string, { label: string; href: string }> = {
  box: { label: 'Box layout props', href: '/components/box#props' },
  margin: { label: 'margin props', href: '/components/box#spacing' },
  padding: { label: 'padding props', href: '/components/box#spacing' },
  'escape-hatches': { label: 'styling escape hatches', href: '/components/box#escape-hatches' },
  ref: { label: 'a ref', href: '/components/box#refs' },
}

/** The API table for one public component or compound part, from props.json. */
export function PropsTable({ of }: { of: string }) {
  const doc = all[of]
  if (!doc) throw new Error(`props.json has no component named ${of}`)
  return (
    <section className="props-table" aria-label={`${of} props`}>
      {doc.props.length > 0 ? (
        <table>
          <caption>
            <code>{of}</code> props
          </caption>
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {doc.props.map((prop) => (
              <tr key={prop.name}>
                <th scope="row">
                  <code>{prop.name}</code>
                  {prop.required && <span className="props-required"> (required)</span>}
                </th>
                <td>
                  <code>{prop.type}</code>
                </td>
                <td>{prop.default === undefined ? '—' : <code>{prop.default}</code>}</td>
                <td>{prop.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>
          <code>{of}</code> has no props of its own.
        </p>
      )}
      {doc.groups.length > 0 && (
        <p>
          Also accepts{' '}
          {doc.groups.map((group, index) => (
            <span key={group}>
              {index > 0 && (index === doc.groups.length - 1 ? ' and ' : ', ')}
              <Link href={groups[group]?.href ?? '#'}>{groups[group]?.label ?? group}</Link>
            </span>
          ))}
          , and the native attributes of the element it renders.
        </p>
      )}
    </section>
  )
}
