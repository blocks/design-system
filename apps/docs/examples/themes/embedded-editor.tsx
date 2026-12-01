import './editor.css'

export default function EmbeddedEditor() {
  return (
    <section
      aria-label="Host page"
      style={{ fontFamily: '"Courier New", monospace', color: 'rgb(120, 40, 0)' }}
    >
      <p>This paragraph belongs to the host page and keeps its own color and font.</p>
      <section className="example-editor" aria-label="Embedded editor">
        <p>The editor follows the reader’s light or dark preference.</p>
      </section>
      <section
        className="example-editor"
        data-ds-theme="dark"
       
        aria-label="Embedded editor, dark"
        style={{ marginTop: 16 }}
      >
        <p>This editor is always dark.</p>
      </section>
    </section>
  )
}
