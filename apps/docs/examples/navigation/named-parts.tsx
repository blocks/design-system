import { BreadcrumbItem, BreadcrumbRoot } from '@blocks/design-system'

export default function NamedParts() {
  return (
    <BreadcrumbRoot aria-label="Board location" separator="›">
      <BreadcrumbItem href="#boards">Boards</BreadcrumbItem>
      <BreadcrumbItem href="#board-launch">Launch</BreadcrumbItem>
      <BreadcrumbItem isCurrentPage>Write release notes</BreadcrumbItem>
    </BreadcrumbRoot>
  )
}
