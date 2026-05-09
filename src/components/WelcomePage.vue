<template>
  <div
    class="min-h-screen bg-slate-100 flex items-center justify-center p-4"
    dir="rtl"
  >
    <div class="w-full max-w-sm">

      <!-- کارت پروفایل -->
      <div class="bg-white rounded-3xl overflow-hidden shadow-xl">

        <!-- هدر رنگی -->
        <div class="h-28 relative"
          :class="user.gender === 'female'
            ? 'bg-gradient-to-l from-pink-500 to-rose-400'
            : 'bg-gradient-to-l from-indigo-600 to-blue-500'"
        >
          <!-- پترن دکوراتیو -->
          <svg class="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 112" preserveAspectRatio="xMidYMid slice">
            <circle cx="350" cy="20" r="80" fill="white"/>
            <circle cx="50" cy="100" r="60" fill="white"/>
          </svg>
        </div>

        <!-- آواتار -->
        <div class="flex justify-center -mt-14 relative z-10 mb-4">
          <div class="w-28 h-28 rounded-full border-4 border-white overflow-hidden shadow-xl bg-slate-100">

            <!-- آواتار زن -->
            <svg v-if="user.gender === 'female'" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <rect width="200" height="200" fill="#fce7f3"/>
              <!-- بدن -->
              <path d="M40 200 Q40 140 100 135 Q160 140 160 200Z" fill="#ec4899"/>
              <!-- گردن -->
              <rect x="85" y="110" width="30" height="25" rx="5" fill="#fddcb5"/>
              <!-- سر -->
              <ellipse cx="100" cy="90" rx="42" ry="46" fill="#fddcb5"/>
              <!-- مو بالا -->
              <ellipse cx="100" cy="55" rx="44" ry="22" fill="#7c3aed"/>
              <!-- مو کنار چپ -->
              <ellipse cx="58" cy="90" rx="14" ry="30" fill="#7c3aed"/>
              <!-- مو کنار راست -->
              <ellipse cx="142" cy="90" rx="14" ry="30" fill="#7c3aed"/>
              <!-- ابرو -->
              <path d="M78 74 Q88 70 96 74" stroke="#5b21b6" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <path d="M104 74 Q112 70 122 74" stroke="#5b21b6" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <!-- چشم‌ها -->
              <ellipse cx="87" cy="84" rx="7" ry="7.5" fill="white"/>
              <ellipse cx="113" cy="84" rx="7" ry="7.5" fill="white"/>
              <circle cx="87" cy="85" r="4.5" fill="#5b21b6"/>
              <circle cx="113" cy="85" r="4.5" fill="#5b21b6"/>
              <circle cx="89" cy="83" r="1.5" fill="white"/>
              <circle cx="115" cy="83" r="1.5" fill="white"/>
              <!-- بینی -->
              <path d="M97 95 Q100 100 103 95" stroke="#e8a87c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              <!-- لب -->
              <path d="M86 108 Q100 116 114 108" stroke="#e91e8c" stroke-width="2.5" fill="#f9a8d4" stroke-linecap="round"/>
            </svg>

            <!-- آواتار مرد -->
            <svg v-else viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <rect width="200" height="200" fill="#e0e7ff"/>
              <!-- بدن + کت -->
              <path d="M35 200 Q35 138 100 133 Q165 138 165 200Z" fill="#1e3a5f"/>
              <!-- پیراهن سفید -->
              <path d="M85 133 Q100 145 115 133 L112 200 L88 200Z" fill="white"/>
              <!-- کراوات -->
              <path d="M97 135 L103 135 L106 160 L100 168 L94 160Z" fill="#dc2626"/>
              <!-- گردن -->
              <rect x="86" y="110" width="28" height="24" rx="5" fill="#fddcb5"/>
              <!-- سر -->
              <ellipse cx="100" cy="88" rx="40" ry="44" fill="#fddcb5"/>
              <!-- مو -->
              <path d="M60 78 Q62 45 100 42 Q138 45 140 78 Q138 55 100 52 Q62 55 60 78Z" fill="#1a1a2e"/>
              <!-- ابرو -->
              <path d="M76 72 Q86 68 94 72" stroke="#1a1a2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <path d="M106 72 Q114 68 124 72" stroke="#1a1a2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <!-- چشم‌ها -->
              <ellipse cx="87" cy="83" rx="7" ry="7.5" fill="white"/>
              <ellipse cx="113" cy="83" rx="7" ry="7.5" fill="white"/>
              <circle cx="87" cy="84" r="4.5" fill="#1a1a2e"/>
              <circle cx="113" cy="84" r="4.5" fill="#1a1a2e"/>
              <circle cx="89" cy="82" r="1.5" fill="white"/>
              <circle cx="115" cy="82" r="1.5" fill="white"/>
              <!-- بینی -->
              <path d="M97 94 Q100 99 103 94" stroke="#e8a87c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              <!-- لب -->
              <path d="M87 107 Q100 114 113 107" stroke="#c2855a" stroke-width="2" fill="none" stroke-linecap="round"/>
              <!-- ریش کم‌پشت -->
              <path d="M80 112 Q100 122 120 112 Q115 118 100 120 Q85 118 80 112Z" fill="#1a1a2e" opacity="0.15"/>
            </svg>

          </div>
        </div>

        <!-- اطلاعات اصلی -->
        <div class="text-center px-6 pb-6">
          <h1 class="text-xl font-bold text-slate-800 mb-1">{{ user.name }}</h1>

          <div class="inline-flex items-center gap-1.5 bg-slate-100 rounded-full px-3 py-1 mb-6">
            <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span class="text-xs text-slate-500">{{ user.base?.name }}</span>
          </div>

          <div class="grid grid-cols-3 gap-2 mb-6">
            <div class="bg-slate-50 rounded-2xl p-3">
              <p class="text-xs text-slate-400 mb-1">نقش</p>
              <p class="text-xs font-bold text-slate-700 truncate">{{ user.role }}</p>
            </div>
            <div class="bg-slate-50 rounded-2xl p-3">
              <p class="text-xs text-slate-400 mb-1">کد پایگاه</p>
              <p class="text-xs font-bold text-slate-700">{{ user.base?.code }}</p>
            </div>
            <div class="bg-slate-50 rounded-2xl p-3">
              <p class="text-xs text-slate-400 mb-1">تلفن</p>
              <p class="text-xs font-bold text-slate-700 ltr">{{ user.phone }}</p>
            </div>
          </div>

          <!-- دکمه خروج -->
          <button
            @click="logout"
            class="w-full py-3 rounded-2xl text-sm font-bold text-white transition-all duration-200 active:scale-95"
            :class="user.gender === 'female'
              ? 'bg-gradient-to-l from-pink-500 to-rose-400 hover:from-pink-600 hover:to-rose-500 shadow-lg shadow-pink-500/30'
              : 'bg-gradient-to-l from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600 shadow-lg shadow-indigo-500/30'"
          >
            خروج از حساب کاربری
          </button>
        </div>

      </div>

      <!-- شماره حساب -->
      <div class="mt-4 bg-white rounded-2xl px-5 py-4 flex items-center justify-between shadow-sm">
        <span class="text-xs text-slate-400">شماره حساب</span>
        <span class="text-sm font-mono font-bold text-slate-700">{{ user.account_number }}</span>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const user = ref({})

onMounted(() => {
  const stored = localStorage.getItem('user')
  if (!stored) {
    router.push('/')
    return
  }
  user.value = JSON.parse(stored)
})

function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  router.push('/')
}
</script>
