'use client'

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Menu, X } from 'lucide-react'
import { configuredValue, emailUrl, projectUrl, siteConfig, whatsappUrl } from '@/lib/config'
import { useLanguage } from '@/components/language-provider'
import { PastryCaseStudyTab, type PastryCaseStudyContent } from '@/components/pastry-case-study'
import { ImageLightbox, type LightboxImage } from '@/components/image-lightbox'
import { PastryWebsiteModal } from '@/components/pastry-website-modal'
import { WhatsAppBubble } from '@/components/whatsapp-bubble'
import type { Language } from '@/lib/translations'

function RichText({ text }: { text: string }) {
  let emphasis = false
  return <>{text.split(/(<\/?em>|<\/?more>|<br\s*\/>)/).map((part, index) => {
    if (part === '<em>' || part === '<more>') { emphasis = true; return null }
    if (part === '</em>' || part === '</more>') { emphasis = false; return null }
    if (part.startsWith('<br')) return <br key={index} />
    return emphasis ? <em key={index}>{part}</em> : <span key={index}>{part}</span>
  })}</>
}

const navKeys = [
  { href: '#work', key: 'work' },
  { href: '#services', key: 'services' },
  { href: '#approach', key: 'approach' },
  { href: '#about', key: 'about' },
] as const

export function SiteHeader({ caseStudyMode = false, caseStudySlug }: { caseStudyMode?: boolean; caseStudySlug?: string }) {
  const [open, setOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const caseNav = [
    { href: '#case-overview', label: t.caseNav.overview },
    { href: '#case-process', label: t.caseNav.decisions },
    { href: '#case-identity', label: t.caseNav.identity },
    { href: '#case-applications', label: t.caseNav.applications },
    ...(caseStudySlug === 'cc-pasteleria' ? [
      { href: '#case-website', label: t.caseNav.website },
      { href: '#case-impact', label: t.caseNav.impact },
      { href: '#case-delivery', label: t.caseNav.delivery },
    ] : [{ href: '#case-impact', label: t.caseNav.impact }]),
  ]

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
    setOpen(false)
  }

  function navigateToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false)
    if (!caseStudyMode) return
    event.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={caseStudyMode ? 'site-header case-study-header' : 'site-header'}>
      <a className="wordmark" href={caseStudyMode ? '#case-overview' : '#top'} aria-label={t.homeLabel} onClick={(event) => navigateToSection(event, caseStudyMode ? '#case-overview' : '#top')}>Joaquin <span>Rodriguez</span></a>
      <span className="availability">{t.availability}</span>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? t.menuClose : t.menuOpen} onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label={t.navigationLabel}>
        {caseStudyMode
          ? caseNav.map((item) => <a key={item.href} href={item.href} onClick={(event) => navigateToSection(event, item.href)}>{item.label}</a>)
          : navKeys.map((item) => <a key={item.href} href={item.href} onClick={(event) => navigateToSection(event, item.href)}>{t.nav[item.key]}</a>)}
        <a className="nav-contact" href="#contact" onClick={(event) => navigateToSection(event, '#contact')}>{t.nav.contact} <ArrowUpRight aria-hidden="true" /></a>
        <div className="language-toggle" role="group" aria-label={t.language}>
          <button type="button" aria-pressed={language === 'es'} onClick={() => changeLanguage('es')}>ES</button>
          <span aria-hidden="true">/</span>
          <button type="button" aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>EN</button>
        </div>
      </nav>
    </header>
  )
}

export function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero-topline"><span>{t.heroKicker}</span><span>{t.heroDisciplines}</span></div>
      <div className="hero-main">
        <p className="eyebrow"><span className="eyebrow-dot" />{t.heroEyebrow}</p>
        <h1 className="font-serif" id="hero-heading"><RichText text={t.heroTitle} /></h1>
        <div className="hero-bottom">
          <p className="hero-copy">{t.heroDescription}</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">{t.exploreWork} <ArrowDownRight aria-hidden="true" /></a><a className="text-link" href="#contact">{t.talkBusiness} <ArrowUpRight aria-hidden="true" /></a></div>
        </div>
      </div>
      <div className="hero-scroll"><span>{t.scrollExplore}</span><span className="scroll-line" /></div>
    </section>
  )
}

export function ProblemSection() {
  const { t } = useLanguage()
  return (
    <section className="problem section-pad" id="why-design">
      <div className="section-kicker"><span>{t.problemLabel}</span><span>{t.problemAside}</span></div>
      <div className="problem-grid">
        <h2 className="font-serif"><RichText text={t.problemTitle} /></h2>
        <div className="problem-content"><p className="lead">{t.problemIntro}</p><ul className="problem-list">{t.problems.map((problem, index) => <li key={problem}><span>0{index + 1}</span>{problem}<ArrowUpRight aria-hidden="true" /></li>)}</ul><p className="small-note">{t.problemOutro}</p></div>
      </div>
    </section>
  )
}

export function ServicesSection() {
  const { t } = useLanguage()
  return (
    <section className="services section-pad" id="services">
      <div className="section-kicker"><span>{t.servicesLabel}</span><span>{t.servicesAside}</span></div>
      <div className="services-heading"><h2 className="font-serif"><RichText text={t.servicesTitle} /></h2><p>{t.servicesIntro}</p></div>
      <div className="service-list">{t.services.map((service, index) => <article className="service-row" key={service.title}><span className="service-number">0{index + 1}</span><div><h3>{service.title}</h3><p className="service-outcome">{service.outcome}</p></div><div className="service-description"><p>{service.description}</p><span>{service.tags}</span></div><ArrowUpRight className="service-arrow" aria-hidden="true" /></article>)}</div>
    </section>
  )
}

type Project = {
  slug: string
  title: string
  titleEs: string
  category: string
  categoryEs: string
  description: string
  descriptionEs: string
  image: string
  link: string | null
  status?: string
  imageAlt: string
  imageAltEs: string
}

export type CaseStudyImageKey = 'logoColor' | 'logoBlack' | 'logoWhite' | 'truck' | 'materials' | 'shirt'

export type CaseStudyContent = {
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
  images: Array<{ key: CaseStudyImageKey; src: string; alt: string; altEs: string }>
}

export function ProjectCard({ project, index, onOpenCaseStudy }: { project: Project; index: number; onOpenCaseStudy?: () => void }) {
  const { language, t } = useLanguage()
  const href = projectUrl(project.slug)
  const isCaseStudy = ['las-4-r', 'cc-pasteleria'].includes(project.slug) && Boolean(onOpenCaseStudy)
  const title = language === 'es' ? project.titleEs : project.title
  const category = language === 'es' ? project.categoryEs : project.category
  const description = language === 'es' ? project.descriptionEs : project.description
  const imageAlt = language === 'es' ? project.imageAltEs : project.imageAlt
  const projectAction = isCaseStudy ? t.openCaseStudy : href ? t.projectView : t.projectDiscuss
  const previewLabel = isCaseStudy ? t.openCaseStudy : href ? t.projectView : project.status === 'In development' ? t.caseStudy : t.projectDiscuss
  const preview = <div className="project-image-wrap"><img src={project.image} alt={imageAlt} loading="lazy" /><span className="project-view">{previewLabel} <ArrowUpRight aria-hidden="true" /></span>{project.status && <span className="project-status">{project.status === 'In development' ? t.inDevelopment : t.featured}</span>}</div>
  const opensExternal = Boolean(href) && !isCaseStudy
  const target = opensExternal ? '_blank' : undefined
  const rel = opensExternal ? 'noopener noreferrer' : undefined

  return (
    <article className={`project-card project-${index + 1}${isCaseStudy ? ' project-case-study' : ''}`}>
      {isCaseStudy
        ? <button className="project-image-link project-image-button" id={`${project.slug}-case-study-trigger`} type="button" onClick={onOpenCaseStudy} aria-label={`${t.openCaseStudy}: ${title}`}>{preview}</button>
        : <a className="project-image-link" href={href || '#contact'} aria-label={`${projectAction}: ${title}`} target={target} rel={rel}>{preview}</a>}
      <div className="project-meta"><div><span className="project-category">{category}</span><h3>{title}</h3></div>{isCaseStudy
        ? <button className="project-arrow" type="button" onClick={onOpenCaseStudy} aria-label={`${t.openCaseStudy}: ${title}`}><ArrowUpRight aria-hidden="true" /></button>
        : <a className="project-arrow" href={href || '#contact'} target={target} rel={rel} aria-label={`${projectAction}: ${title}`}><ArrowUpRight aria-hidden="true" /></a>}</div>
      <p className="project-description">{description}</p>
    </article>
  )
}

export function WorkSection({ projects, onOpenCaseStudy }: { projects: Project[]; onOpenCaseStudy?: (slug: string) => void }) {
  const { t } = useLanguage()
  return (
    <section className="work section-pad" id="work">
      <div className="section-kicker"><span>{t.workLabel}</span><span>{t.workAside}</span></div>
      <div className="work-heading"><h2 className="font-serif"><RichText text={t.workTitle} /></h2><p>{t.workIntro}</p></div>
      <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} index={index} project={project} onOpenCaseStudy={onOpenCaseStudy && ['las-4-r', 'cc-pasteleria'].includes(project.slug) ? () => onOpenCaseStudy(project.slug) : undefined} />)}</div>
      <p className="projects-note">{t.projectsNote}</p>
    </section>
  )
}

export function ProcessSection() {
  const { t } = useLanguage()
  return (
    <section className="process section-pad" id="approach">
      <div className="section-kicker"><span>{t.processLabel}</span><span>{t.processAside}</span></div>
      <div className="process-heading"><p className="eyebrow">{t.processEyebrow}</p><h2 className="font-serif"><RichText text={t.processTitle} /></h2></div>
      <div className="process-track">{t.process.map((step, index) => <article className="process-step" key={step.title}><span className="process-index">0{index + 1}<i /></span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
    </section>
  )
}

export function AboutSection() {
  const { t } = useLanguage()
  const hasProfile = configuredValue(siteConfig.profileImage)
  return (
    <section className="about section-pad" id="about">
      <div className="section-kicker"><span>{t.aboutLabel}</span><span>{t.aboutAside}</span></div>
      <div className="about-grid"><div className="portrait-placeholder" role="img" aria-label={t.portraitAlt}>{hasProfile ? <img className="profile-image" src={siteConfig.profileImage} alt={t.portraitAlt} /> : <><div className="portrait-monogram">Y<span>O</span></div><span className="portrait-caption">{t.portraitCaption}</span></>}</div><div className="about-copy"><p className="eyebrow">{t.aboutEyebrow}</p><h2 className="font-serif"><RichText text={t.aboutTitle} /></h2><p>{t.aboutParagraph1}</p><p>{t.aboutParagraph2}</p><div className="about-tags">{t.aboutTags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="text-link" href="#contact">{t.aboutCta} <ArrowUpRight aria-hidden="true" /></a></div></div>
    </section>
  )
}

export function TrustSection() {
  const { t } = useLanguage()
  return (
    <section className="trust section-pad"><div className="section-kicker"><span>{t.trustLabel}</span><span>{t.trustAside}</span></div><div className="trust-content"><h2 className="font-serif"><RichText text={t.trustTitle} /></h2><p>{t.trustDescription}</p><div className="trust-points">{t.trustPoints.map((point, index) => <span key={point}><b>0{index + 1}</b>{point}</span>)}</div></div></section>
  )
}

function FooterLink({ href, label, missing }: { href: string | null; label: string; missing: string }) {
  return href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label} <ArrowUpRight aria-hidden="true" /></a> : <span className="footer-placeholder" title={missing}>{label} <span aria-hidden="true">·</span></span>
}

export function ContactSection() {
  const { t } = useLanguage()
  const mailLink = emailUrl(t.nav.contact)
  const linkedIn = configuredValue(siteConfig.linkedinUrl) ? siteConfig.linkedinUrl : null
  const whatsapp = whatsappUrl()

  return (
    <section className="contact section-pad" id="contact">
      <div className="section-kicker"><span>{t.contactLabel}</span><span>{t.contactAside}</span></div>
      <div className="contact-main"><p className="eyebrow">{t.contactEyebrow}</p><h2 className="font-serif"><RichText text={t.contactTitle} /></h2><p>{t.contactDescription}</p><InquiryForm mailLink={mailLink} /></div>
      <footer className="footer"><a className="wordmark" href="#top" aria-label={t.homeLabel}>Joaquin <span>Rodriguez</span></a><p>{t.footerDescription}</p><div className="footer-links"><FooterLink href={mailLink} label={t.emailLink} missing={t.missingLink} /><FooterLink href={linkedIn} label={t.linkedinLink} missing={t.missingLink} /><FooterLink href={whatsapp} label={t.whatsappLink} missing={t.missingLink} /></div><span className="copyright">© {new Date().getFullYear()} · {t.copyright}</span></footer>
    </section>
  )
}

function InquiryForm({ mailLink }: { mailLink: string | null }) {
  const { t, language } = useLanguage()
  const [feedback, setFeedback] = useState<'' | 'validation' | 'email-missing' | 'prepared'>('')
  const [errors, setErrors] = useState<Record<string, 'required' | 'email'>>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea'))
    const nextErrors: Record<string, 'required' | 'email'> = {}
    let firstInvalid: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | undefined

    fields.forEach((field) => {
      const invalidEmail = field instanceof HTMLInputElement && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)
      if (field.required && !field.value.trim()) {
        nextErrors[field.name] = 'required'
        firstInvalid ||= field
      } else if (invalidEmail) {
        nextErrors[field.name] = 'email'
        firstInvalid ||= field
      }
    })

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setFeedback('validation')
      firstInvalid?.focus()
      return
    }

    if (!mailLink) {
      setFeedback('email-missing')
      return
    }

    const values = new FormData(form)
    const serviceValue = String(values.get('service'))
    const serviceLabel = t.serviceOptions.find((option) => option.value === serviceValue)?.label ?? serviceValue
    const subject = language === 'es' ? `Consulta de proyecto: ${serviceLabel}` : `Project inquiry: ${serviceLabel}`
    const body = [
      `${t.name}: ${values.get('name')}`,
      `${t.email}: ${values.get('email')}`,
      `${t.business}: ${values.get('business')}`,
      `${t.serviceNeeded}: ${serviceLabel}`, 
      '',
      String(values.get('project')),
    ].join('\n')
    window.location.href = emailUrl(subject, body) ?? '#contact'
    setFeedback('prepared')
  }

  const errorFor = (name: string) => {
    const error = errors[name]
    return error === 'email' ? t.validationEmail : error === 'required' ? t.validationRequired : ''
  }
  const feedbackMessage = feedback === 'validation' ? t.validationAll : feedback === 'email-missing' ? t.emailNotConfigured : feedback === 'prepared' ? t.emailPrepared : ''
  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-fields">
        <label>{t.name}<input name="name" autoComplete="name" required aria-invalid={Boolean(errorFor('name'))} aria-describedby={errorFor('name') ? 'error-name' : undefined} />{errorFor('name') && <span className="form-error" id="error-name">{errorFor('name')}</span>}</label>
        <label>{t.email}<input name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errorFor('email'))} aria-describedby={errorFor('email') ? 'error-email' : undefined} />{errorFor('email') && <span className="form-error" id="error-email">{errorFor('email')}</span>}</label>
        <label>{t.business}<input name="business" autoComplete="organization" required aria-invalid={Boolean(errorFor('business'))} aria-describedby={errorFor('business') ? 'error-business' : undefined} />{errorFor('business') && <span className="form-error" id="error-business">{errorFor('business')}</span>}</label>
        <label>{t.serviceNeeded}<select name="service" defaultValue="" required aria-invalid={Boolean(errorFor('service'))} aria-describedby={errorFor('service') ? 'error-service' : undefined}><option value="" disabled>{t.selectService}</option>{t.serviceOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select>{errorFor('service') && <span className="form-error" id="error-service">{errorFor('service')}</span>}</label>
        <label className="form-wide">{t.projectDescription}<textarea name="project" rows={4} required aria-invalid={Boolean(errorFor('project'))} aria-describedby={errorFor('project') ? 'error-project' : undefined} />{errorFor('project') && <span className="form-error" id="error-project">{errorFor('project')}</span>}</label>
      </div>
      <button className="button button-sage" type="submit">{t.submitInquiry} <ArrowRight aria-hidden="true" /></button>
      <p className="contact-config">{t.emailConfigNotice}</p>
      <p className="form-feedback" aria-live="polite">{feedbackMessage}</p>
    </form>
  )
}

function CaseStudyTab({ caseStudy, onBack }: { caseStudy: CaseStudyContent; onBack: () => void }) {
  const { language, t } = useLanguage()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)
  const text = (english: string, spanish: string) => language === 'es' ? spanish : english
  const imageFor = (key: CaseStudyImageKey) => caseStudy.images.find((image) => image.key === key)!
  const businessWebsite = projectUrl('las-4-r')
  const logoKeys: CaseStudyImageKey[] = ['logoColor', 'logoBlack', 'logoWhite']
  const applicationKeys: CaseStudyImageKey[] = ['truck', 'materials', 'shirt']

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <>
    <main className="case-study" aria-labelledby="case-title">
      <section className="case-hero section-pad" id="case-overview">
        <div className="section-kicker"><span>{t.caseKicker}</span><span>{t.caseScope}</span></div>
        <button className="case-back-link" type="button" onClick={onBack}><ArrowLeft aria-hidden="true" />{t.caseBack}</button>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="eyebrow">{t.caseCategory}</p>
            <h1 className="font-serif" id="case-title" ref={headingRef} tabIndex={-1}>{text(caseStudy.title, caseStudy.titleEs)}</h1>
            <p className="case-lead">{text(caseStudy.intro, caseStudy.introEs)}</p>
          </div>
          <figure className="case-primary-logo"><div className="case-primary-art"><img src={imageFor('logoColor').src} alt={language === 'es' ? imageFor('logoColor').altEs : imageFor('logoColor').alt} /></div><figcaption>{t.caseMedia.logoColor.title} · {t.caseMedia.logoColor.description}</figcaption></figure>
        </div>
        <div className="case-facts"><span>{t.caseCategory}</span><span>{t.caseScope}</span><span>LAS 4-R</span>{businessWebsite && <a href={businessWebsite} target="_blank" rel="noreferrer">{t.caseExternalLink} <ArrowUpRight aria-hidden="true" /></a>}</div>
      </section>

      <section className="case-story section-pad" id="case-story">
        <div className="section-kicker"><span>01 / {t.caseRequestLabel}</span><span>{t.caseChallengeLabel}</span></div>
        <div className="case-brief-grid">
          <article><span className="case-label">{t.caseRequestLabel}</span><p>{text(caseStudy.request, caseStudy.requestEs)}</p></article>
          <article><span className="case-label">{t.caseChallengeLabel}</span><p>{text(caseStudy.challenge, caseStudy.challengeEs)}</p></article>
          <article><span className="case-label">{t.caseObjectiveLabel}</span><p>{text(caseStudy.objective, caseStudy.objectiveEs)}</p></article>
        </div>
      </section>

      <section className="case-process section-pad" id="case-process">
        <div className="section-kicker"><span>02 / {t.caseApproachLabel}</span><span>{t.caseDeliverablesLabel}</span></div>
        <div className="case-process-heading"><h2 className="font-serif">{t.caseDecisionHeading}</h2><p>{text(caseStudy.approach, caseStudy.approachEs)}</p></div>
        <div className="case-decisions">{t.caseDecisions.map((step, index) => <article className="case-decision" key={step.title}><span className="case-decision-index">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div>
        <div className="case-deliverables"><span className="case-label">{t.caseDeliverablesLabel}</span><p>{text(caseStudy.deliverables, caseStudy.deliverablesEs)}</p></div>
      </section>

      <section className="case-identity section-pad" id="case-identity">
        <div className="section-kicker"><span>03 / {t.caseNav.identity}</span><span>{t.caseIdentityLabel}</span></div>
        <div className="case-section-heading"><h2 className="font-serif">{t.caseIdentityLabel}</h2><p>{text(caseStudy.deliverables, caseStudy.deliverablesEs)}</p></div>
        <div className="case-logo-grid">{logoKeys.map((key) => <CaseMediaCard key={key} image={imageFor(key)} language={language} copy={t.caseMedia[key]} variant={key} />)}</div>
      </section>

      <section className="case-applications section-pad" id="case-applications">
        <div className="section-kicker"><span>04 / {t.caseApplicationsLabel}</span><span>{t.caseCategory}</span></div>
        <div className="case-section-heading"><h2 className="font-serif">{t.caseApplicationsLabel}</h2><p>{text(caseStudy.businessUse, caseStudy.businessUseEs)}</p></div>
        <div className="case-application-grid">{applicationKeys.map((key) => {
          const image = imageFor(key)
          const copy = t.caseMedia[key]
          const alt = language === 'es' ? image.altEs : image.alt
          return <CaseMediaCard key={key} image={image} language={language} copy={copy} variant={key} onZoom={() => setLightboxImage({ src: image.src, alt, caption: `${copy.title} · ${copy.description}` })} />
        })}</div>
        <p className="case-mockup-note">{t.caseMockupNotice}</p>
      </section>

      <section className="case-impact section-pad" id="case-impact">
        <div className="section-kicker"><span>05 / {t.caseImpactLabel}</span><span>LAS 4-R</span></div>
        <div className="case-impact-content"><p className="eyebrow">{t.caseImpactLabel}</p><h2 className="font-serif">{t.caseImpactTitle}</h2><p className="case-impact-summary">{text(caseStudy.impact, caseStudy.impactEs)}</p><p className="case-impact-note">{text(caseStudy.impactNote, caseStudy.impactNoteEs)}</p><button className="button button-sage" type="button" onClick={onBack}>{t.caseBack} <ArrowLeft aria-hidden="true" /></button></div>
      </section>
      <ContactSection />
    </main>
    <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </>
  )
}

function CaseMediaCard({ image, language, copy, variant, onZoom }: { image: CaseStudyContent['images'][number]; language: Language; copy: { title: string; description: string }; variant: CaseStudyImageKey; onZoom?: () => void }) {
  const { t } = useLanguage()
  const alt = language === 'es' ? image.altEs : image.alt

  return (
    <figure className={`case-media-card case-media-${variant}`}>
      <div className="case-media-image">
        {onZoom
          ? <button className="zoom-trigger" type="button" onClick={(event) => { event.currentTarget.focus(); onZoom() }} aria-label={`${t.zoomImage}: ${alt}`} aria-haspopup="dialog"><img src={image.src} alt={alt} loading="lazy" /><span className="zoom-hint" aria-hidden="true"><Maximize2 aria-hidden="true" />{t.zoomHint}</span></button>
          : <img src={image.src} alt={alt} loading="lazy" />}
      </div>
      <figcaption><span className="case-media-title">{copy.title}</span><span>{copy.description}</span></figcaption>
    </figure>
  )
}

export function Portfolio({ projects, caseStudy, pastryCaseStudy }: { projects: Project[]; caseStudy: CaseStudyContent | null; pastryCaseStudy: PastryCaseStudyContent | null }) {
  const { language, t } = useLanguage()
  const [activeCaseStudySlug, setActiveCaseStudySlug] = useState<string | null>(null)
  const [showPastryModal, setShowPastryModal] = useState(false)
  const lastOpenedSlug = useRef<string | null>(null)

  function getCaseStudy(slug: string | null) {
    if (slug === 'las-4-r') return caseStudy
    if (slug === 'cc-pasteleria') return pastryCaseStudy
    return null
  }

  useEffect(() => {
    function syncCaseStudyWithHistory() {
      const slug = window.location.hash.startsWith('#case-') ? window.location.hash.slice('#case-'.length) : null
      const exists = getCaseStudy(slug)
      setActiveCaseStudySlug(exists ? slug : null)
      if (exists && slug) lastOpenedSlug.current = slug
      else if (lastOpenedSlug.current) window.requestAnimationFrame(() => document.getElementById(`${lastOpenedSlug.current}-case-study-trigger`)?.focus())
    }

    syncCaseStudyWithHistory()
    window.addEventListener('popstate', syncCaseStudyWithHistory)
    window.addEventListener('hashchange', syncCaseStudyWithHistory)
    return () => {
      window.removeEventListener('popstate', syncCaseStudyWithHistory)
      window.removeEventListener('hashchange', syncCaseStudyWithHistory)
    }
  }, [caseStudy, pastryCaseStudy])

  const activeCaseStudy = getCaseStudy(activeCaseStudySlug)
  const activeTitle = activeCaseStudy
    ? language === 'es' ? activeCaseStudy.titleEs : activeCaseStudy.title
    : t.metadataTitle

  useEffect(() => {
    document.title = activeTitle
  }, [activeTitle])

  useEffect(() => {
    setShowPastryModal(activeCaseStudySlug === 'cc-pasteleria')
  }, [activeCaseStudySlug])

  function openCaseStudy(slug: string) {
    if (!getCaseStudy(slug)) return
    lastOpenedSlug.current = slug
    window.history.pushState({ caseStudy: slug }, '', `#case-${slug}`)
    setActiveCaseStudySlug(slug)
    window.scrollTo(0, 0)
  }

  function closeCaseStudy() {
    if (window.history.state?.caseStudy === activeCaseStudySlug) {
      window.history.back()
      return
    }
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#work`)
    setActiveCaseStudySlug(null)
    if (lastOpenedSlug.current) window.requestAnimationFrame(() => document.getElementById(`${lastOpenedSlug.current}-case-study-trigger`)?.focus())
  }

  return (
    <>
      <SiteHeader caseStudyMode={Boolean(activeCaseStudySlug)} caseStudySlug={activeCaseStudySlug ?? undefined} />
      <WhatsAppBubble />
      <PastryWebsiteModal open={showPastryModal && activeCaseStudySlug === 'cc-pasteleria'} onClose={() => setShowPastryModal(false)} />
      {activeCaseStudySlug === 'las-4-r' && caseStudy
        ? <CaseStudyTab caseStudy={caseStudy} onBack={closeCaseStudy} />
        : activeCaseStudySlug === 'cc-pasteleria' && pastryCaseStudy
          ? <main><PastryCaseStudyTab caseStudy={pastryCaseStudy} onBack={closeCaseStudy} /><ContactSection /></main>
          : <main>
              <Hero />
              <ProblemSection />
              <ServicesSection />
              <WorkSection projects={projects} onOpenCaseStudy={openCaseStudy} />
              <ProcessSection />
              <AboutSection />
              <TrustSection />
              <ContactSection />
            </main>}
    </>
  )
}
