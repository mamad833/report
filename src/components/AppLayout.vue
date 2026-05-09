<template>
  <div class="min-h-screen bg-gray-50" dir="rtl">

    <!-- Overlay موبایل -->
    <div v-if="sidebarOpen"
      class="fixed inset-0 bg-black/40 z-30 lg:hidden"
      @click="sidebarOpen = false"/>

    <!-- Sidebar -->
    <aside
      class="fixed top-0 right-0 h-full w-64 bg-white shadow-lg flex flex-col z-40 transition-transform duration-300"
      :class="sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'">

      <!-- لوگو -->
      <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <div>
            <p class="text-sm font-bold text-gray-800">سامانه گزارش</p>
            <p class="text-xs text-gray-400">مدیریت گزارش‌ها</p>
          </div>
        </div>
        <button @click="sidebarOpen = false" class="lg:hidden p-1.5 rounded-lg hover:bg-gray-100">
          <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- پروفایل -->
      <div class="px-4 py-3 border-b border-gray-100">
        <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
          <div class="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0"
            :class="user.gender === 'female' ? 'bg-pink-100' : 'bg-indigo-100'">
            <svg v-if="user.gender === 'female'" viewBox="0 0 200 200" class="w-full h-full">
              <rect width="200" height="200" fill="#fce7f3"/>
              <path d="M40 200 Q40 140 100 135 Q160 140 160 200Z" fill="#ec4899"/>
              <rect x="85" y="110" width="30" height="25" rx="5" fill="#fddcb5"/>
              <ellipse cx="100" cy="90" rx="42" ry="46" fill="#fddcb5"/>
              <ellipse cx="100" cy="55" rx="44" ry="22" fill="#7c3aed"/>
              <ellipse cx="58" cy="90" rx="14" ry="30" fill="#7c3aed"/>
              <ellipse cx="142" cy="90" rx="14" ry="30" fill="#7c3aed"/>
              <circle cx="87" cy="85" r="4" fill="#5b21b6"/>
              <circle cx="113" cy="85" r="4" fill="#5b21b6"/>
            </svg>
            <svg v-else viewBox="0 0 200 200" class="w-full h-full">
              <rect width="200" height="200" fill="#e0e7ff"/>
              <path d="M35 200 Q35 138 100 133 Q165 138 165 200Z" fill="#1e3a5f"/>
              <path d="M85 133 Q100 145 115 133 L112 200 L88 200Z" fill="white"/>
              <path d="M97 135 L103 135 L106 160 L100 168 L94 160Z" fill="#dc2626"/>
              <rect x="86" y="110" width="28" height="24" rx="5" fill="#fddcb5"/>
              <ellipse cx="100" cy="88" rx="40" ry="44" fill="#fddcb5"/>
              <path d="M60 78 Q62 45 100 42 Q138 45 140 78 Q138 55 100 52 Q62 55 60 78Z" fill="#1a1a2e"/>
              <circle cx="87" cy="84" r="4" fill="#1a1a2e"/>
              <circle cx="113" cy="84" r="4" fill="#1a1a2e"/>
            </svg>
          </div>
          <div class="min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">{{ user.name }}</p>
            <p class="text-xs text-gray-400 truncate">{{ user.base?.name }}</p>
          </div>
        </div>
      </div>

      <!-- منو -->
      <nav class="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        <RouterLink
          v-for="item in menuItems" :key="item.to" :to="item.to"
          @click="sidebarOpen = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
          :class="isActive(item.to)
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'">
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"/>
          </svg>
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- خروج -->
      <div class="px-3 py-3 border-t border-gray-100">
        <button @click="logout"
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
          </svg>
          خروج از سیستم
        </button>
      </div>
    </aside>

    <!-- محتوا -->
    <div class="lg:mr-64 min-h-screen flex flex-col">

      <!-- هدر -->
      <header class="bg-white border-b border-gray-100 px-4 sm:px-6 py-3.5 sticky top-0 z-20 flex items-center justify-between gap-4">
        <!-- دکمه منو موبایل -->
        <button @click="sidebarOpen = true"
          class="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors flex-shrink-0">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

        <div class="flex-1 min-w-0">
          <h1 class="text-sm font-bold text-gray-800 truncate">{{ currentTitle }}</h1>
          <p class="text-xs text-gray-400 hidden sm:block">{{ currentDate }}</p>
        </div>

        <div class="flex items-center gap-2 flex-shrink-0">
          <div class="w-8 h-8 rounded-xl overflow-hidden hidden sm:block"
            :class="user.gender === 'female' ? 'bg-pink-100' : 'bg-indigo-100'">
            <svg v-if="user.gender === 'female'" viewBox="0 0 200 200" class="w-full h-full">
              <rect width="200" height="200" fill="#fce7f3"/>
              <path d="M40 200 Q40 140 100 135 Q160 140 160 200Z" fill="#ec4899"/>
              <ellipse cx="100" cy="90" rx="42" ry="46" fill="#fddcb5"/>
              <ellipse cx="100" cy="55" rx="44" ry="22" fill="#7c3aed"/>
              <circle cx="87" cy="85" r="4" fill="#5b21b6"/>
              <circle cx="113" cy="85" r="4" fill="#5b21b6"/>
            </svg>
            <svg v-else viewBox="0 0 200 200" class="w-full h-full">
              <rect width="200" height="200" fill="#e0e7ff"/>
              <path d="M35 200 Q35 138 100 133 Q165 138 165 200Z" fill="#1e3a5f"/>
              <ellipse cx="100" cy="88" rx="40" ry="44" fill="#fddcb5"/>
              <path d="M60 78 Q62 45 100 42 Q138 45 140 78 Q138 55 100 52 Q62 55 60 78Z" fill="#1a1a2e"/>
              <circle cx="87" cy="84" r="4" fill="#1a1a2e"/>
              <circle cx="113" cy="84" r="4" fill="#1a1a2e"/>
            </svg>
          </div>
          <div class="text-right hidden sm:block">
            <p class="text-xs font-semibold text-gray-700">{{ user.name }}</p>
            <p class="text-xs text-gray-400">{{ user.role }}</p>
          </div>
        </div>
      </header>

      <!-- محتوای صفحه -->
      <main class="flex-1 p-4 sm:p-6">
        <RouterView />
      </main>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute, RouterLink, RouterView } from 'vue-router'

const router = useRouter()
const route = useRoute()
const user = ref({})
const sidebarOpen = ref(false)

function toJalali(gy, gm, gd) {
  const g_d_no = [31,28+(gy%4==0&&(gy%100!=0||gy%400==0)?1:0),31,30,31,30,31,31,30,31,30,31]
  let jy = gy <= 1600 ? 0 : 979
  gy -= gy <= 1600 ? 621 : 1600
  let gy2 = gm > 2 ? gy + 1 : gy
  let days = 365*gy + Math.floor((gy2+3)/4) - Math.floor((gy2+99)/100) + Math.floor((gy2+399)/400) - 80 + gd
  for (let i = 0; i < gm-1; i++) days += g_d_no[i]
  jy += 33*Math.floor(days/12053); days %= 12053
  jy += 4*Math.floor(days/1461); days %= 1461
  if (days > 365) { jy += Math.floor((days-1)/365); days = (days-1)%365 }
  const jm = days < 186 ? 1+Math.floor(days/31) : 7+Math.floor((days-186)/30)
  const jd = 1 + (days < 186 ? days%31 : (days-186)%30)
  return [jy, jm, jd]
}

const currentDate = computed(() => {
  const now = new Date()
  const [jy, jm, jd] = toJalali(now.getFullYear(), now.getMonth()+1, now.getDate())
  const months = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند']
  const days = ['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه']
  return `${days[now.getDay()]}، ${jd} ${months[jm-1]} ${jy}`
})

onMounted(() => {
  const stored = localStorage.getItem('user')
  if (!stored) { router.push('/'); return }
  user.value = JSON.parse(stored)
})

function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  router.push('/')
}

const menuItems = [
  { to: '/app/dashboard', label: 'داشبورد', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { to: '/app/reports', label: 'گزارش‌ها', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { to: '/app/reports/create', label: 'گزارش جدید', icon: 'M12 4v16m8-8H4' },
  { to: '/app/categories', label: 'دسته‌بندی‌ها', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
]

function isActive(to) {
  if (to === '/app/reports') return route.path === '/app/reports' || (route.path.startsWith('/app/reports/') && route.path !== '/app/reports/create')
  return route.path === to
}

const currentTitle = computed(() => menuItems.find(i => isActive(i.to))?.label || 'سامانه گزارش')
</script>
