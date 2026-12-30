export const siteConfig = {
  brandName: 'Joaquin Rodriguez',
  email: 'YOUR_EMAIL_HERE',
  whatsappNumber: 'YOUR_WHATSAPP_NUMBER_HERE',
  linkedinUrl: 'YOUR_LINKEDIN_URL_HERE',
  profileImage: '/images/YOUR_PROFILE_IMAGE_HERE.jpg',
  // Replace each placeholder with its real URL. The C&C Pastelería URL feeds the
  // official-website modal CTA; the NEXUS URL opens the project in a new tab.
  projects: {
    'las-4-r': 'YOUR_LAS_4R_PROJECT_URL_HERE',
    'cc-pasteleria': 'https://pasteleriacyc.vercel.app/',
    nexus: 'YOUR_NEXUS_PROJECT_URL_HERE',
  },
} as const

export function configuredValue(value: string) {
  return value.trim().length > 0 && !value.includes('YOUR_')
}

export function projectUrl(slug: string) {
  const value = siteConfig.projects[slug as keyof typeof siteConfig.projects]
  return typeof value === 'string' && configuredValue(value) ? value : null
}

export function emailUrl(subject: string, body = '') {
  if (!configuredValue(siteConfig.email)) return null
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`
}

export function whatsappUrl() {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '')
  return configuredValue(siteConfig.whatsappNumber) && digits ? `https://wa.me/${digits}` : null
}
