<template>
  <div>
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    
    <!-- Global components -->
    <ClientOnly>
      <ThemeToggle />
      <ScrollToTop />
    </ClientOnly>
  </div>
</template>

<script setup>
// JSON-LD Structured Data
const jsonLdSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://sambuilds.co.ke/#person',
      name: 'Sam Dev Builds',
      jobTitle: 'Full-Stack Developer & Cybersecurity Consultant',
      url: 'https://sambuilds.co.ke',
      sameAs: [
        'https://github.com/samgabe'
      ],
      knowsAbout: ['Vue.js', 'Nuxt', 'Flutter', 'Go', 'FastAPI', 'Python', 'TailwindCSS', 'Cybersecurity']
    },
    {
      '@type': 'WebSite',
      '@id': 'https://sambuilds.co.ke/#website',
      url: 'https://sambuilds.co.ke',
      name: 'Sam Dev Builds Portfolio',
      description: 'Full-stack developer building scalable web, mobile, and backend systems.',
      publisher: {
        '@id': 'https://sambuilds.co.ke/#person'
      }
    }
  ]
}

// SEO and meta
useHead({
  titleTemplate: '%s - Sam Dev Builds',
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: '#0f172a' }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(jsonLdSchema)
    }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

// Theme initialization
onMounted(() => {
  if (process.client) {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark')
    }
  }
})
</script>
