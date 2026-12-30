'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowUpRight, Maximize2, Monitor, Smartphone, Tablet } from 'lucide-react'
import { projectUrl } from '@/lib/config'
import { useLanguage } from '@/components/language-provider'
import { ImageLightbox, type LightboxImage } from '@/components/image-lightbox'

export type PastryCaseImage = {
  src: string
  alt: string
  altEs: string
}

export type PastryCaseStudyContent = {
  slug: string
  title: string
  titleEs: string
  intro: string
  introEs: string
  request: string
  requestEs: string
  challenge: string
  challengeEs: string
  objective: string
  objectiveEs: string
  approach: string
  approachEs: string
  deliverables: string
  deliverablesEs: string
  businessUse: string
  businessUseEs: string
  impact: string
  impactEs: string
  impactNote: string
  impactNoteEs: string
  visualIdentity: string
  visualIdentityEs: string
  websiteExperience: string
  websiteExperienceEs: string
  websiteSections: string
  websiteSectionsEs: string
  websiteInteractions: string
  websiteInteractionsEs: string
  clientFeedback: string
  clientFeedbackEs: string
  images: {
    wordmark: PastryCaseImage | null
    cake: PastryCaseImage | null
    applicationCake: PastryCaseImage | null
    packaging: PastryCaseImage | null
    desktop: PastryCaseImage | null
    tablet: PastryCaseImage | null
    mobile: PastryCaseImage | null
  }
}

const palette = [
  { color: 'var(--bakery-beige)', key: 0 },
  { color: 'var(--bakery-sand)', key: 1 },
  { color: 'var(--bakery-paper)', key: 2 },
  { color: 'var(--bakery-cream)', key: 3 },
  { color: 'var(--bakery-cocoa)', key: 4 },
]

const screenSpecs = [
  { key: 'desktop', ratio: 'desktop', icon: Monitor },
  { key: 'tablet', ratio: 'tablet', icon: Tablet },
  { key: 'mobile', ratio: 'mobile', icon: Smartphone },
] as const

export function PastryCaseStudyTab({ caseStudy, onBack }: { caseStudy: PastryCaseStudyContent; onBack: () => void }) {
  const { language, t } = useLanguage()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)
  const text = (english: string, spanish: string) => language === 'es' ? spanish : english
  const website = projectUrl('cc-pasteleria')
  const sectionTitles = (language === 'es' ? caseStudy.websiteSectionsEs : caseStudy.websiteSections)
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
  const applicationMockups: Array<{ image: PastryCaseImage; title: string; note: string }> = [
    ...(caseStudy.images.applicationCake ? [{ image: caseStudy.images.applicationCake, title: t.bakeryApplicationPhoto, note: t.bakeryProductImageNote }] : []),
    ...(caseStudy.images.packaging ? [{ image: caseStudy.images.packaging, title: t.bakeryApplicationPackaging, note: t.bakeryMockupImageNote }] : []),
  ]

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div className="pastry-case-study" aria-labelledby="pastry-case-title">
      <section className="pastry-case-hero section-pad" id="case-overview">
        <div className="section-kicker"><span>{t.bakeryKicker}</span><span>{t.bakeryScope}</span></div>
        <div className="pastry-hero-layout">
          <div className="pastry-hero-copy">
            <button className="case-back-link" type="button" onClick={onBack}><ArrowLeft aria-hidden="true" />{t.caseBack}</button>
            <p className="eyebrow">{t.bakeryCategory}</p>
            <h1 className="font-serif" id="pastry-case-title" ref={headingRef} tabIndex={-1}>{text(caseStudy.title, caseStudy.titleEs)}</h1>
            <p className="case-lead">{text(caseStudy.intro, caseStudy.introEs)}</p>
            <span className="pastry-project-type">{t.bakeryProjectType}</span>
          </div>
          <figure className="pastry-hero-image">
            {caseStudy.images.cake
              ? <img src={caseStudy.images.cake.src} alt={language === 'es' ? caseStudy.images.cake.altEs : caseStudy.images.cake.alt} />
              : <div className="pastry-hero-image-pending">{t.bakeryProductImageNote}</div>}
            <figcaption>{t.bakeryHeroImageNote}</figcaption>
          </figure>
        </div>
        <figure className="pastry-wordmark-area">
          {caseStudy.images.wordmark
            ? <img className="pastry-wordmark-image" src={caseStudy.images.wordmark.src} alt={language === 'es' ? caseStudy.images.wordmark.altEs : caseStudy.images.wordmark.alt} />
            : <div className="pastry-wordmark-pending" role="img" aria-label={t.bakeryLogoPending}><span>C&amp;C</span><small>{t.bakeryWordmarkLabel}</small></div>}
          <figcaption>{t.bakeryLogoPendingNote}</figcaption>
        </figure>
      </section>

      <section className="pastry-project section-pad" id="case-story">
        <div className="section-kicker"><span>01 / {t.bakeryContextLabel}</span><span>{t.bakeryChallengeLabel}</span></div>
        <div className="pastry-story-grid">
          <h2 className="font-serif">{t.bakeryContextTitle}</h2>
          <div className="pastry-story-copy">
            <article><span className="case-label">{t.bakeryContextLabel}</span><p>{text(caseStudy.request, caseStudy.requestEs)}</p></article>
            <article><span className="case-label">{t.bakeryChallengeLabel}</span><p>{text(caseStudy.challenge, caseStudy.challengeEs)}</p></article>
            <article><span className="case-label">{t.bakeryObjectiveLabel}</span><p>{text(caseStudy.objective, caseStudy.objectiveEs)}</p></article>
          </div>
        </div>
      </section>

      <section className="pastry-identity section-pad" id="case-identity">
        <div className="section-kicker"><span>02 / {t.bakerySectionIdentity}</span><span>{t.bakeryIdentityTitle}</span></div>
        <div className="pastry-identity-grid">
          <div className="pastry-identity-copy"><p className="eyebrow">{t.bakeryCategory}</p><h2 className="font-serif">{t.bakeryIdentityTitle}</h2><p>{text(caseStudy.visualIdentity, caseStudy.visualIdentityEs)}</p><p className="pastry-pending-note">{t.bakeryIdentityPendingNote}</p></div>
          <div className="pastry-palette"><h3>{t.bakeryPaletteTitle}</h3><div className="pastry-swatches">{palette.map((swatch) => <div className="pastry-swatch" key={swatch.key}><span className="pastry-swatch-color" style={{ '--swatch-color': swatch.color } as CSSProperties} /><span>{t.bakeryPalette[swatch.key]}</span></div>)}</div><p>{t.bakeryPaletteNote}</p></div>
        </div>
      </section>

      <section className="pastry-process section-pad" id="case-process">
        <div className="section-kicker"><span>03 / {t.bakerySectionProcess}</span><span>{t.bakerySectionWebsite}</span></div>
        <div className="pastry-process-heading"><h2 className="font-serif">{t.bakeryDirectionTitle}</h2><p>{text(caseStudy.approach, caseStudy.approachEs)}</p></div>
        <div className="pastry-decision-grid">{t.bakeryDirectionDecisions.map((decision, index) => <article className="pastry-decision" key={decision.title}><span>0{index + 1}</span><h3>{decision.title}</h3><p>{decision.description}</p></article>)}</div>
      </section>

      <section className="pastry-applications section-pad" id="case-applications">
        <div className="section-kicker"><span>04 / {t.bakerySectionApplications}</span><span>{t.bakeryApplicationsTitle}</span></div>
        <div className="case-section-heading"><h2 className="font-serif">{t.bakeryApplicationsTitle}</h2><p>{t.bakeryApplicationsDescription}</p></div>
        <div className="pastry-mockup-grid">{applicationMockups.map(({ image, title, note }) => {
          const alt = language === 'es' ? image.altEs : image.alt
          return (
            <figure key={image.src}>
              <button className="zoom-trigger" type="button" onClick={(event) => { event.currentTarget.focus(); setLightboxImage({ src: image.src, alt, caption: `${title} · ${note}` }) }} aria-label={`${t.zoomImage}: ${alt}`} aria-haspopup="dialog">
                <img src={image.src} alt={alt} loading="lazy" />
                <span className="zoom-hint" aria-hidden="true"><Maximize2 aria-hidden="true" />{t.zoomHint}</span>
              </button>
              <figcaption><b>{title}</b><span>{note}</span></figcaption>
            </figure>
          )
        })}</div>
      </section>

      <section className="pastry-process pastry-website-structure section-pad" id="case-web-structure">
        <div className="section-kicker"><span>05 / UX/UI</span><span>{t.bakerySectionsTitle}</span></div>
        <div className="pastry-process-heading"><h2 className="font-serif">{t.bakerySectionsTitle}</h2><p>{text(caseStudy.websiteExperience, caseStudy.websiteExperienceEs)}</p></div>
        <ol className="pastry-section-list">{sectionTitles.map((title, index) => <li key={title}><span>0{index + 1}</span>{title}</li>)}</ol>
        <div className="pastry-interaction-note"><span>{t.bakeryInteractionsTitle}</span><p>{text(caseStudy.websiteInteractions, caseStudy.websiteInteractionsEs)}</p></div>
      </section>

      <section className="pastry-feedback-section section-pad" id="case-impact">
        <div className="section-kicker"><span>06 / {t.bakerySectionImpact}</span><span>{t.bakeryClientFeedbackTitle}</span></div>
        <div className="pastry-feedback"><p className="eyebrow">{t.bakeryClientFeedbackLabel}</p><blockquote>{text(caseStudy.clientFeedback || caseStudy.impact, caseStudy.clientFeedbackEs || caseStudy.impactEs)}</blockquote><p>{text(caseStudy.impactNote, caseStudy.impactNoteEs)}</p></div>
      </section>

      <section className="pastry-website section-pad" id="case-website">
        <div className="section-kicker"><span>07 / {t.bakerySectionWebsite}</span><span>{t.bakeryDesktop} · {t.bakeryTablet} · {t.bakeryMobile}</span></div>
        <div className="case-section-heading"><h2 className="font-serif">{t.bakeryWebsiteTitle}</h2><p>{text(caseStudy.websiteExperience, caseStudy.websiteExperienceEs)}</p></div>
        <div className="pastry-screen-grid">{screenSpecs.map(({ key, ratio, icon: DeviceIcon }) => {
          const screenshot = caseStudy.images[key]
          const label = key === 'desktop' ? t.bakeryDesktop : key === 'tablet' ? t.bakeryTablet : t.bakeryMobile
          const alt = screenshot ? (language === 'es' ? screenshot.altEs : screenshot.alt) : `${label}: ${t.bakeryScreenshotPending}`
          return (
            <figure className={`pastry-screen-card pastry-screen-${ratio}`} key={key}>
              {screenshot ? <button className="zoom-trigger pastry-screen-zoom" type="button" onClick={(event) => { event.currentTarget.focus(); setLightboxImage({ src: screenshot.src, alt, caption: `${label} · ${alt}` }) }} aria-label={`${t.zoomImage}: ${alt}`} aria-haspopup="dialog"><img src={screenshot.src} alt={alt} loading="lazy" /><span className="zoom-hint" aria-hidden="true"><Maximize2 aria-hidden="true" />{t.zoomHint}</span></button> : <div className="pastry-screen-pending"><DeviceIcon aria-hidden="true" /><b>{t.bakeryScreenshotPending}</b><span>{t.bakeryScreenshotUpload}</span></div>}
              <figcaption>{label}</figcaption>
            </figure>
          )
        })}</div>
        <div className="pastry-url-panel"><div><span>{t.bakeryUrlTitle}</span><p>{website ? t.projectView : t.bakeryUrlMissing}</p></div>{website && <a className="text-link" href={website} target="_blank" rel="noreferrer">{t.projectView} <ArrowUpRight aria-hidden="true" /></a>}</div>
      </section>

      <section className="pastry-outcome section-pad" id="case-delivery">
        <div className="section-kicker"><span>08 / {t.bakerySectionDelivery}</span><span>{t.bakeryClientFeedbackTitle}</span></div>
        <div className="pastry-delivery-content"><p className="eyebrow">{t.bakeryDeliveryTitle}</p><h2 className="font-serif">{t.bakeryDeliveryTitle}</h2><p>{text(caseStudy.deliverables, caseStudy.deliverablesEs)}</p><p>{text(caseStudy.businessUse, caseStudy.businessUseEs)}</p><ul className="pastry-delivery-list">{t.bakeryDeliveryItems.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <div className="pastry-final-cta"><div><h3>{t.bakeryClosingTitle}</h3><p>{t.bakeryClosingDescription}</p></div><button className="button button-dark" type="button" onClick={onBack}>{t.bakeryReturnProjects} <ArrowLeft aria-hidden="true" /></button></div>
      </section>
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  )
}
