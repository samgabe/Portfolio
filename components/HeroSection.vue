<template>
  <section id="home" class="min-h-screen flex items-center section-padding relative overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0 -z-10">
      <div class="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div class="absolute top-40 right-10 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 2s;"></div>
      <div class="absolute bottom-20 left-1/2 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 4s;"></div>
    </div>

    <div class="container-custom">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="space-y-8">
          <div class="space-y-4 animate-slide-in-left">
            <div class="flex items-center space-x-2">
              <span class="tech-badge">Available for Hire</span>
              <span class="flex items-center text-green-500 text-sm font-medium">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Open to opportunities
              </span>
            </div>
            
            <h1 class="heading-xl">
              I build digital products that <span class="gradient-text">move businesses forward</span>
            </h1>
            
            <h2 class="heading-lg text-gray-600 dark:text-dark-600">
              Full-Stack Developer • Product Builder • Cybersecurity Consultant
            </h2>
          </div>

          <div class="space-y-6 animate-slide-in-left" style="animation-delay: 0.2s;">
            <p class="text-body max-w-2xl">
              I help founders, organizations, and teams turn ideas into reliable web, mobile, and backend systems that are fast, secure, and ready for real-world use. Based in Kenya, I design and ship practical software for agriculture, fintech, HR, community platforms, and digital transformation.
            </p>

            <div class="flex flex-wrap gap-4">
              <NuxtLink to="#contact" class="btn-primary">
                <Icon name="i-heroicons-paper-airplane" class="w-5 h-5 mr-2" />
                Get In Touch
              </NuxtLink>
              <NuxtLink to="#projects" class="btn-secondary">
                <Icon name="i-heroicons-briefcase" class="w-5 h-5 mr-2" />
                View Projects
              </NuxtLink>
            </div>
          </div>

          <!-- Social Links -->
          <div class="flex space-x-6 animate-slide-in-left" style="animation-delay: 0.4s;">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              :title="social.name"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-600 dark:text-dark-600 hover:text-primary-500 transition-colors duration-200"
            >
              <Icon :name="social.icon" class="w-6 h-6" />
            </a>
          </div>
        </div>

        <!-- Visual Element -->
        <div class="relative animate-slide-in-right">
          <div class="relative">
            <!-- Main Card -->
            <div class="card p-8 space-y-6">
              <div class="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-dark-300">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow">
                    <Icon name="i-heroicons-cpu-chip" class="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 class="font-bold text-sm">Active Engineering Stack</h3>
                    <p class="text-xs text-gray-500 dark:text-dark-500">Full-Stack & Security</p>
                  </div>
                </div>
                <span class="px-2.5 py-1 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-300 rounded-full text-xs font-semibold">
                  Production Ready
                </span>
              </div>
              
              <div class="space-y-3">
                <p class="text-sm font-semibold text-gray-700 dark:text-dark-700">Core Expertise & Technologies:</p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="tech in coreStack" :key="tech.name" class="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 dark:bg-dark-200 text-gray-800 dark:text-dark-700">
                    <Icon :name="tech.icon" class="w-4 h-4 mr-1.5 text-primary-500" />
                    {{ tech.name }}
                  </span>
                </div>
              </div>

              <!-- Stats -->
              <div class="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200 dark:border-dark-300 text-center">
                <div>
                  <div class="text-2xl font-bold text-primary-500">38+</div>
                  <div class="text-caption">Projects</div>
                </div>
                <div>
                  <div class="text-2xl font-bold text-accent-500">5+</div>
                  <div class="text-caption">Industries</div>
                </div>
                <div>
                  <div class="text-2xl font-bold text-green-500">15+</div>
                  <div class="text-caption">Clients</div>
                </div>
              </div>
            </div>

            <!-- Floating Badges -->
            <div class="absolute -top-3 -right-3 px-3 py-1.5 bg-accent-500 text-white rounded-lg text-xs font-bold shadow-lg animate-float">
              FastAPI & Go APIs
            </div>
            <div class="absolute -bottom-3 -left-3 px-3 py-1.5 bg-primary-500 text-white rounded-lg text-xs font-bold shadow-lg animate-float" style="animation-delay: 1.5s;">
              Vue 3 & Flutter
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <NuxtLink to="#about" aria-label="Scroll to About section">
        <Icon name="i-heroicons-chevron-down" class="w-6 h-6 text-gray-400 hover:text-primary-500 transition-colors" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
// Social links
const socialLinks = [
  {
    name: 'GitHub',
    icon: 'i-simple-icons-github',
    url: 'https://github.com/samgabe'
  },
  {
    name: 'Portfolio',
    icon: 'i-heroicons-globe-alt',
    url: 'https://sambuilds.co.ke'
  },
  {
    name: 'Email',
    icon: 'i-heroicons-envelope',
    url: 'mailto:sam@sambuilds.co.ke'
  }
]

// Core Stack Items
const coreStack = [
  { name: 'Vue 3 & Nuxt', icon: 'i-simple-icons-vuedotjs' },
  { name: 'Flutter', icon: 'i-simple-icons-flutter' },
  { name: 'Go Backend', icon: 'i-simple-icons-go' },
  { name: 'Python / FastAPI', icon: 'i-simple-icons-fastapi' },
  { name: 'TensorFlow ML', icon: 'i-simple-icons-tensorflow' },
  { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql' }
]
</script>

