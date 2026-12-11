<template>
  <section id="about" class="section-padding bg-white dark:bg-dark-100">
    <div class="container-custom">
      <div class="text-center mb-16">
        <h2 class="heading-lg gradient-text mb-4">About Me</h2>
        <p class="text-body max-w-2xl mx-auto">
          Full-stack software engineer & cybersecurity consultant building robust digital infrastructure across emerging sectors
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="space-y-6">
          <div class="prose prose-lg dark:prose-invert max-w-none">
            <p>
              I'm a full-stack developer and cybersecurity consultant based in Kenya, with a passion for 
              building innovative, scalable solutions that solve real-world problems. My journey in tech 
              has been driven by curiosity and a commitment to creating impactful applications that drive business growth.
            </p>
            
            <p>
              With extensive experience spanning Agriculture Tech, FinTech, HR Management,
              and Community Administration, I specialize in bridging complex backend systems with fast, intuitive mobile and web frontends.
            </p>
          </div>

          <!-- Core Technical Pillars -->
          <div class="grid grid-cols-2 gap-6">
            <div v-for="pillar in corePillars" :key="pillar.title" class="text-center p-6 card hover:shadow-glow transition-all duration-300">
              <div class="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                <Icon :name="pillar.icon" class="w-7 h-7 text-white" />
              </div>
              <h3 class="font-semibold text-sm mb-1.5">{{ pillar.title }}</h3>
              <p class="text-caption text-xs">{{ pillar.description }}</p>
            </div>
          </div>
        </div>

        <!-- Visual/Stats -->
        <div class="space-y-8">
          <!-- Experience Card -->
          <div class="card p-8">
            <h3 class="heading-md mb-6 text-center">Core Technical Capabilities</h3>
            <div class="space-y-6">
              <div v-for="stat in experienceStats" :key="stat.label" class="flex items-center justify-between">
                <span class="font-medium text-sm">{{ stat.label }}</span>
                <div class="flex items-center space-x-2">
                  <div class="w-32 bg-gray-200 dark:bg-dark-300 rounded-full h-2">
                    <div 
                      class="h-2 bg-gradient-primary rounded-full transition-all duration-1000"
                      :style="{ width: stat.percentage + '%' }"
                    ></div>
                  </div>
                  <span class="text-xs font-semibold text-primary-500">{{ stat.value }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Location & Availability -->
          <div class="card p-6">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <Icon name="i-heroicons-map-pin" class="w-5 h-5 text-primary-500" />
                <span class="font-medium text-sm">Kenya 🇰🇪</span>
              </div>
              <div class="flex items-center space-x-3">
                <Icon name="i-heroicons-globe-alt" class="w-5 h-5 text-accent-500" />
                <span class="font-medium text-sm">Global Remote</span>
              </div>
            </div>
            <div class="mt-4 pt-4 border-t border-gray-200 dark:border-dark-300">
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-dark-600">Response Time</span>
                <span class="text-sm font-semibold">Within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Technologies I Love -->
      <div class="mt-16">
        <h3 class="heading-md text-center mb-8">Technologies I Build With</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div 
            v-for="tech in favoriteTech" 
            :key="tech.name"
            class="card p-4 text-center hover:shadow-glow transition-all duration-300 group"
          >
            <Icon :name="tech.icon" class="w-8 h-8 mx-auto mb-2 text-primary-500 group-hover:scale-110 transition-transform" />
            <span class="text-sm font-medium">{{ tech.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Core technical pillars
const corePillars = [
  {
    title: 'Scalable Backends',
    icon: 'i-heroicons-server',
    description: 'High-throughput Go & FastAPI REST microservices'
  },
  {
    title: 'Cross-Platform Mobile',
    icon: 'i-heroicons-device-phone-mobile',
    description: 'Production Flutter & Jetpack Compose mobile apps'
  },
  {
    title: 'On-Device & Cloud ML',
    icon: 'i-heroicons-cpu-chip',
    description: 'TensorFlow yield & predictive model integration'
  },
  {
    title: 'Security & Privacy',
    icon: 'i-heroicons-shield-check',
    description: 'Cybersecurity audits, RBAC & data protection'
  }
]

// Experience stats
const experienceStats = [
  { label: 'Full-Stack Web (Vue 3/Nuxt)', value: 'Expert', percentage: 95 },
  { label: 'Mobile (Flutter/Kotlin)', value: 'Advanced', percentage: 88 },
  { label: 'Backend APIs (Go/Python)', value: 'Expert', percentage: 92 },
  { label: 'Machine Learning (FastAPI/TF)', value: 'Advanced', percentage: 80 },
  { label: 'Cybersecurity Audits & Auth', value: 'Advanced', percentage: 85 }
]

// Favorite technologies
const favoriteTech = [
  { name: 'Vue.js 3', icon: 'i-simple-icons-vuedotjs' },
  { name: 'Flutter', icon: 'i-simple-icons-flutter' },
  { name: 'Go (Golang)', icon: 'i-simple-icons-go' },
  { name: 'FastAPI', icon: 'i-simple-icons-fastapi' },
  { name: 'TailwindCSS', icon: 'i-simple-icons-tailwindcss' },
  { name: 'Nuxt 4', icon: 'i-simple-icons-nuxtdotjs' }
]
</script>

