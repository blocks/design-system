import { NavList, NavListHeading, NavListItem } from '@blocks/design-system'

// NavListSection renders a heading from `title`. Build a section by hand when
// it needs something more, using NavListHeading for the same label style.
export default function CustomSection() {
  return (
    <NavList aria-label="Saved stations">
      <li>
        <NavListHeading id="saved-heading">Saved · 2</NavListHeading>
        <ul aria-labelledby="saved-heading" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          <NavListItem href="#saved-alta">Alta</NavListItem>
          <NavListItem href="#saved-taos">Taos</NavListItem>
        </ul>
      </li>
    </NavList>
  )
}
