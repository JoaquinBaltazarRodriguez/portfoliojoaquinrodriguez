'use client'

import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { projectUrl } from '@/lib/config'
import { useLanguage } from '@/components/language-provider'

export function PastryWebsiteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      const isOutside = !dialogRef.current?.contains(active)

      if (event.shiftKey && (active === first || isOutside)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || isOutside)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      const caseTitle = document.getElementById('pastry-case-title')
      if (caseTitle instanceof HTMLElement && caseTitle.isConnected) caseTitle.focus()
    }
  }, [open])

  if (!open) return null

  const websiteUrl = projectUrl('cc-pasteleria')

  return (
    <div
      className="pastry-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="pastry-modal-card"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pastry-modal-title"
        aria-describedby="pastry-modal-description"
      >
        <button ref={closeButtonRef} className="pastry-modal-close" type="button" autoFocus onClick={onClose} aria-label={t.pastryModalClose}>
          <X aria-hidden="true" />
        </button>
        <p className="pastry-modal-eyebrow">{t.pastryModalEyebrow}</p>
        <h2 className="font-serif" id="pastry-modal-title">{t.pastryModalTitle}</h2>
        <p className="pastry-modal-description" id="pastry-modal-description">{t.pastryModalDescription}</p>
        <div className="pastry-modal-actions">
          {websiteUrl
            ? <a className="pastry-modal-primary" href={websiteUrl} target="_blank" rel="noopener noreferrer" onClick={onClose}>{t.pastryModalVisit}<ArrowUpRight aria-hidden="true" /></a>
            : <span className="pastry-modal-primary is-pending" aria-disabled="true">{t.pastryModalVisit}</span>}
          <p className="pastry-modal-note">{websiteUrl ? t.pastryModalNewTab : t.pastryModalPending}</p>
          <button className="pastry-modal-secondary" type="button" onClick={onClose}>{t.pastryModalStay}</button>
        </div>
      </div>
    </div>
  )
}
