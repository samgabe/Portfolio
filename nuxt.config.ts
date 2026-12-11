// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  site: {
    url: 'https://sambuilds.co.ke'
  },

  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt'
  ],

  // TailwindCSS
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.js',
    viewer: true,
  },

  // Google Fonts
  googleFonts: {
    families: {
      Inter: '200..800',
      'JetBrains Mono': '400..700'
    }
  },

  // Image optimization
  image: {
    format: ['webp'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536
    }
  },

  // Runtime config
  runtimeConfig: {
    resendApiKey: process.env.NUXT_RESEND_API_KEY || process.env.RESEND_API_KEY || '',
    toEmail: process.env.TO_EMAIL || 'samgabe1998@gmail.com',
    public: {
      githubUrl: 'https://github.com/samgabe',
      portfolioUrl: 'https://sambuilds.co.ke'
    }
  }
})
