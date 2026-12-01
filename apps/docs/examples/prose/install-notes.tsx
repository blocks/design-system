import { Code, Pre, Prose } from '@blocks/design-system'

export default function InstallNotes() {
  return (
    <Prose as="article" aria-labelledby="install-notes-title">
      <h3 id="install-notes-title">Checking a release candidate</h3>
      <p>
        Install the tarball in a clean app, then compare its digest with the one in the release notes. The command
        below prints the SHA-256 of <Code>blocks-design-system-0.1.0-rc.0.tgz</Code>.
      </p>
      <Pre tabIndex={0} aria-label="Command to verify the tarball">
        <code>
          shasum -a 256 ./blocks-design-system-0.1.0-rc.0.tgz | tee release-digest.txt && grep -q
          &quot;$(cat expected-digest.txt)&quot; release-digest.txt && echo &quot;digest matches&quot;
        </code>
      </Pre>
      <p>If the digests differ, rebuild from the tagged revision before installing.</p>
      <a href="#installing-fonts">Next: installing fonts</a>
    </Prose>
  )
}
