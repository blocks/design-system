import { Body, Code } from '@blocks/design-system'

export default function InlineCode() {
  return (
    <Body>
      Set <Code>data-ds-theme</Code> to <Code>"dark"</Code> on any element, or import{' '}
      <Code color="accent-text">@blocks/design-system/reset.css</Code> for global defaults.
    </Body>
  )
}
