'use client'

import { Switch } from '@blocks/design-system'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

/** A small settings panel whose real Switch themes only the panel. */
export function AppearanceSpecimen() {
  const [dark, setDark] = useState(false)
  return (
    <div className="sample component-sample">
      <div className="theme-preview" data-ds-theme={dark ? 'dark' : 'light'}>
        <div className="theme-top">
          <span>Appearance</span>
          <span className="theme-icon">{dark ? <Moon size={16} aria-hidden /> : <Sun size={16} aria-hidden />}</span>
        </div>
        <div className="theme-row">
          <span>Dark mode</span>
          <Switch checked={dark} onCheckedChange={setDark} aria-label="Dark mode in component preview" />
        </div>
      </div>
    </div>
  )
}
