<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4 relative overflow-hidden"
    dir="rtl"
  >
    <!-- Background decorative elements -->
    <div class="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
    <div class="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
    <div class="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
    
    <div class="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-6 sm:p-8 relative z-10 border border-white/20">

      <!-- هدر -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl mb-4 shadow-lg transform hover:scale-110 transition-transform duration-300">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h1 class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">ورود به سیستم</h1>
        <p class="text-sm text-slate-600 mt-2">اطلاعات حساب کاربری خود را وارد کنید</p>
      </div>

      <!-- فرم -->
      <form @submit.prevent="submit" novalidate>

        <!-- نام کاربری -->
        <div class="mb-5">
          <label for="username" class="block text-sm font-medium text-slate-700 mb-1.5">
            نام کاربری
          </label>
          <div class="relative">
            <span class="absolute inset-y-0 right-3 flex items-center text-slate-400 pointer-events-none">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </span>
            <input
              id="username"
              v-model="form.username"
              type="text"
              autocomplete="username"
              placeholder="نام کاربری را وارد کنید"
              class="w-full pr-10 pl-4 py-3 text-sm border rounded-xl outline-none transition-all bg-white/50"
              :class="errors.username
                ? 'border-red-400 focus:ring-2 focus:ring-red-200 focus:border-red-500'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:shadow-lg'"
              @blur="validateUsername"
            />
          </div>
          <p v-if="errors.username" class="mt-1.5 text-xs text-red-500">{{ errors.username }}</p>
        </div>

        <!-- رمز عبور -->
        <div class="mb-7">
          <label for="password" class="block text-sm font-medium text-slate-700 mb-1.5">
            رمز عبور
          </label>
          <div class="relative">
            <span class="absolute inset-y-0 right-3 flex items-center text-slate-400 pointer-events-none">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </span>
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              placeholder="رمز عبور را وارد کنید"
              class="w-full pr-10 pl-10 py-3 text-sm border rounded-xl outline-none transition-all bg-white/50"
              :class="errors.password
                ? 'border-red-400 focus:ring-2 focus:ring-red-200 focus:border-red-500'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:shadow-lg'"
              @blur="validatePassword"
            />
            <button
              type="button"
              :aria-label="showPassword ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'"
              class="absolute inset-y-0 left-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
              @click="showPassword = !showPassword"
            >
              <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </button>
          </div>
          <p v-if="errors.password" class="mt-1.5 text-xs text-red-500">{{ errors.password }}</p>
        </div>

        <!-- دکمه ورود -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-300 relative overflow-hidden group"
          :class="loading
            ? 'bg-gradient-to-r from-indigo-400 to-purple-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-95 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/50'"
        >
          <span class="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
          <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          {{ loading ? 'در حال ورود...' : 'ورود به سیستم' }}
        </button>

        <!-- پیام موفقیت -->
        <div v-if="successMsg" class="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl text-green-700 text-sm text-center font-medium shadow-lg animate-bounce-in">
          <svg class="w-5 h-5 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          {{ successMsg }}
        </div>

      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showPassword = ref(false)
const loading = ref(false)
const successMsg = ref('')

const form = reactive({ username: '', password: '' })
const errors = reactive({ username: '', password: '' })

function validateUsername() {
  errors.username = form.username.trim() ? '' : 'نام کاربری الزامی است'
}

function validatePassword() {
  if (!form.password) errors.password = 'رمز عبور الزامی است'
  else if (form.password.length < 4) errors.password = 'رمز عبور باید حداقل ۴ کاراکتر باشد'
  else errors.password = ''
}

async function submit() {
  validateUsername()
  validatePassword()
  if (errors.username || errors.password) return

  successMsg.value = ''
  loading.value = true

  try {
    const response = await fetch('http://10.145.6.79:8000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: form.username, password: form.password }),
    })

    const data = await response.json()

    if (response.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      router.push('/app/dashboard')
    } else {
      errors.password = data.message || 'نام کاربری یا رمز عبور اشتباه است'
    }
  } catch (e) {
    errors.password = 'خطا در اتصال به سرور'
  } finally {
    loading.value = false
  }
}
</script>
