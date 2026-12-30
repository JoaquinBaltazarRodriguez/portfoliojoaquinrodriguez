export const siteConfig = {
  brandName: 'Joaquin Rodriguez',
  email: 'joaquinbaltazarrodriguez2003@gmail.com',
  whatsappNumber: '3764645806',
  linkedinUrl: 'https://www.linkedin.com/in/joaquin-rodriguez-5b11272a2/',
  profileImage: '/images/retrato-joaquin.png',
  // Replace each placeholder with its real URL. The C&C Pastelería URL feeds the
  // official-website modal CTA; the NEXUS URL opens the project in a new tab.
  projects: {
    'las-4-r': 'YOUR_LAS_4R_PROJECT_URL_HERE',
    'cc-pasteleria': 'https://pasteleriacyc.vercel.app/',
    nexus: 'https://nexusapp-gamma.vercel.app/',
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

export function gmailComposeUrl(subject = '') {
  if (!configuredValue(siteConfig.email)) return null
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: siteConfig.email })
  if (subject) params.set('su', subject)
  return `https://mail.google.com/mail/?${params.toString()}`
}

export function whatsappUrl() {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '')
  return configuredValue(siteConfig.whatsappNumber) && digits ? `https://wa.me/${digits}` : null
}
