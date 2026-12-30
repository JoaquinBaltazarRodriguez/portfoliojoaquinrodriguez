import { LanguageProvider } from '@/components/language-provider'
import { Portfolio, type CaseStudyContent } from '@/components/portfolio-sections'
import type { PastryCaseImage, PastryCaseStudyContent } from '@/components/pastry-case-study'
import { cms } from '@/lib/cms'
import { projectUrl } from '@/lib/config'

function optionalImage(src?: string, alt?: string, altEs?: string): PastryCaseImage | null {
  if (!src) return null
  return {
    src,
    alt: alt || 'C&C Pastelería project image',
    altEs: altEs || alt || 'Imagen del proyecto C&C Pastelería',
  }
}

export default async function Page() {
  const [projectEntries, caseStudyEntries] = await Promise.all([
    cms.getEntries('projects'),
    cms.getEntries('caseStudies'),
  ])

  const projects = projectEntries
    .filter((project) => project.data.visibility === 'published')
    .sort((first, second) => first.data.order - second.data.order)
    .map((project) => ({
      slug: project.slug,
      title: project.data.title,
      titleEs: project.data.titleEs,
      category: project.data.category,
      categoryEs: project.data.categoryEs,
      description: project.data.description,
      descriptionEs: project.data.descriptionEs,
      image: project.data.image,
      link: projectUrl(project.slug),
      status: project.data.status,
      imageAlt: project.data.imageAlt,
      imageAltEs: project.data.imageAltEs,
    }))

  const lasEntry = caseStudyEntries.find((entry) => entry.data.projectSlug === 'las-4-r' && entry.data.visibility === 'published')
  const pastryEntry = caseStudyEntries.find((entry) => entry.data.projectSlug === 'cc-pasteleria' && entry.data.visibility === 'published')

  const caseStudy: CaseStudyContent | null = lasEntry
    ? {
        slug: lasEntry.slug,
        title: lasEntry.data.title,
        titleEs: lasEntry.data.titleEs,
        intro: lasEntry.data.intro,
        introEs: lasEntry.data.introEs,
        request: lasEntry.data.request,
        requestEs: lasEntry.data.requestEs,
        challenge: lasEntry.data.challenge,
        challengeEs: lasEntry.data.challengeEs,
        objective: lasEntry.data.objective,
        objectiveEs: lasEntry.data.objectiveEs,
        approach: lasEntry.data.approach,
        approachEs: lasEntry.data.approachEs,
        deliverables: lasEntry.data.deliverables,
        deliverablesEs: lasEntry.data.deliverablesEs,
        businessUse: lasEntry.data.businessUse,
        businessUseEs: lasEntry.data.businessUseEs,
        impact: lasEntry.data.impact,
        impactEs: lasEntry.data.impactEs,
        impactNote: lasEntry.data.impactNote,
        impactNoteEs: lasEntry.data.impactNoteEs,
        images: [
          { key: 'logoColor', src: lasEntry.data.logoColor || '', alt: lasEntry.data.logoColorAlt || '', altEs: lasEntry.data.logoColorAltEs || '' },
          { key: 'logoBlack', src: lasEntry.data.logoBlack || '', alt: lasEntry.data.logoBlackAlt || '', altEs: lasEntry.data.logoBlackAltEs || '' },
          { key: 'logoWhite', src: lasEntry.data.logoWhite || '', alt: lasEntry.data.logoWhiteAlt || '', altEs: lasEntry.data.logoWhiteAltEs || '' },
          { key: 'truck', src: lasEntry.data.truck || '', alt: lasEntry.data.truckAlt || '', altEs: lasEntry.data.truckAltEs || '' },
          { key: 'materials', src: lasEntry.data.materials || '', alt: lasEntry.data.materialsAlt || '', altEs: lasEntry.data.materialsAltEs || '' },
          { key: 'shirt', src: lasEntry.data.shirt || '', alt: lasEntry.data.shirtAlt || '', altEs: lasEntry.data.shirtAltEs || '' },
        ],
      }
    : null

  const pastryCaseStudy: PastryCaseStudyContent | null = pastryEntry
    ? {
        slug: pastryEntry.slug,
        title: pastryEntry.data.title,
        titleEs: pastryEntry.data.titleEs,
        intro: pastryEntry.data.intro,
        introEs: pastryEntry.data.introEs,
        request: pastryEntry.data.request,
        requestEs: pastryEntry.data.requestEs,
        challenge: pastryEntry.data.challenge,
        challengeEs: pastryEntry.data.challengeEs,
        objective: pastryEntry.data.objective,
        objectiveEs: pastryEntry.data.objectiveEs,
        approach: pastryEntry.data.approach,
        approachEs: pastryEntry.data.approachEs,
        deliverables: pastryEntry.data.deliverables,
        deliverablesEs: pastryEntry.data.deliverablesEs,
        businessUse: pastryEntry.data.businessUse,
        businessUseEs: pastryEntry.data.businessUseEs,
        impact: pastryEntry.data.impact,
        impactEs: pastryEntry.data.impactEs,
        impactNote: pastryEntry.data.impactNote,
        impactNoteEs: pastryEntry.data.impactNoteEs,
        visualIdentity: pastryEntry.data.visualIdentity || '',
        visualIdentityEs: pastryEntry.data.visualIdentityEs || '',
        websiteExperience: pastryEntry.data.websiteExperience || '',
        websiteExperienceEs: pastryEntry.data.websiteExperienceEs || '',
        websiteSections: pastryEntry.data.websiteSections || '',
        websiteSectionsEs: pastryEntry.data.websiteSectionsEs || '',
        websiteInteractions: pastryEntry.data.websiteInteractions || '',
        websiteInteractionsEs: pastryEntry.data.websiteInteractionsEs || '',
        clientFeedback: pastryEntry.data.clientFeedback || '',
        clientFeedbackEs: pastryEntry.data.clientFeedbackEs || '',
        images: {
          wordmark: optionalImage(pastryEntry.data.wordmarkImage, pastryEntry.data.wordmarkImageAlt, pastryEntry.data.wordmarkImageAltEs),
          cake: optionalImage(pastryEntry.data.cakeImage, pastryEntry.data.cakeImageAlt, pastryEntry.data.cakeImageAltEs),
          applicationCake: optionalImage(pastryEntry.data.applicationCakeImage || pastryEntry.data.cakeImage, pastryEntry.data.applicationCakeImageAlt || pastryEntry.data.cakeImageAlt, pastryEntry.data.applicationCakeImageAltEs || pastryEntry.data.cakeImageAltEs),
          packaging: optionalImage(pastryEntry.data.packagingMockup, pastryEntry.data.packagingMockupAlt, pastryEntry.data.packagingMockupAltEs),
          desktop: optionalImage(pastryEntry.data.desktopScreenshot, pastryEntry.data.desktopScreenshotAlt, pastryEntry.data.desktopScreenshotAltEs),
          tablet: optionalImage(pastryEntry.data.tabletScreenshot, pastryEntry.data.tabletScreenshotAlt, pastryEntry.data.tabletScreenshotAltEs),
          mobile: optionalImage(pastryEntry.data.mobileScreenshot, pastryEntry.data.mobileScreenshotAlt, pastryEntry.data.mobileScreenshotAltEs),
        },
      }
    : null

  return (
    <LanguageProvider>
      <Portfolio projects={projects} caseStudy={caseStudy} pastryCaseStudy={pastryCaseStudy} />
    </LanguageProvider>
  )
}
