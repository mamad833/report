<template>
  <div class="max-w-2xl">

    <!-- breadcrumb -->
    <div class="flex items-center gap-2 text-sm text-gray-400 mb-5">
      <RouterLink to="/app/reports" class="hover:text-indigo-600 transition-colors">گزارش‌ها</RouterLink>
      <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
      <span class="text-gray-600 font-medium">{{ isEdit ? 'ویرایش گزارش' : 'گزارش جدید' }}</span>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

      <!-- هدر فرم -->
      <div class="px-6 py-4 border-b border-gray-100 bg-gray-50">
        <h2 class="text-sm font-bold text-gray-700">{{ isEdit ? 'ویرایش اطلاعات گزارش' : 'ثبت گزارش جدید' }}</h2>
      </div>

      <div class="p-6 space-y-5">

        <!-- عنوان -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">عنوان گزارش <span class="text-red-500">*</span></label>
          <input v-model="form.title" type="text" placeholder="عنوان گزارش را وارد کنید"
            class="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all placeholder-gray-300"/>
        </div>

        <!-- دسته‌بندی -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">دسته‌بندی <span class="text-red-500">*</span></label>
          <select v-model="form.category_id"
            class="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white transition-all">
            <option value="">انتخاب دسته‌بندی</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
          </select>
        </div>

        <!-- تاریخ -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">تاریخ گزارش <span class="text-red-500">*</span></label>
          <PersianDatePicker v-model="form.report_date" placeholder="انتخاب تاریخ"/>
        </div>

        <!-- ساعت -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">ساعت شروع</label>
            <input v-model="form.start_time" type="time"
              class="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">ساعت پایان</label>
            <input v-model="form.end_time" type="time"
              class="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"/>
          </div>
        </div>

        <!-- توضیحات -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">توضیحات</label>
          <textarea v-model="form.description" rows="4" placeholder="شرح کامل گزارش را وارد کنید..."
            class="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 resize-none transition-all placeholder-gray-300"></textarea>
        </div>

        <!-- شرکت‌کنندگان -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">شرکت‌کنندگان</label>
          <div class="border border-gray-200 rounded-xl overflow-hidden">
            <div class="bg-gray-50 px-4 py-2 border-b border-gray-100">
              <p class="text-xs text-gray-500">{{ form.participants.length }} نفر انتخاب شده</p>
            </div>
            <div class="max-h-44 overflow-y-auto divide-y divide-gray-50">
              <label v-for="u in baseUsers" :key="u.id"
                class="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-50 transition-colors">
                <input type="checkbox" :value="u.id" v-model="form.participants"
                  class="rounded text-indigo-600 border-gray-300"/>
                <div class="flex-1 min-w-0">
                  <p class="text-sm text-gray-700 font-medium">{{ u.name }}</p>
                </div>
                <span class="text-xs text-gray-400 font-mono">{{ u.account_number }}</span>
              </label>
              <div v-if="baseUsers.length === 0" class="px-4 py-6 text-center text-sm text-gray-400">
                در حال بارگذاری...
              </div>
            </div>
          </div>
        </div>

        <!-- خطا -->
        <div v-if="error" class="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-3 rounded-xl border border-red-100">
          <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          {{ error }}
        </div>

        <!-- دکمه‌ها -->
        <div class="flex gap-3 pt-2">
          <button @click="submit" :disabled="loading"
            class="flex-1 flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-50 shadow-sm">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
            </svg>
            {{ loading ? 'در حال ذخیره...' : (isEdit ? 'ذخیره تغییرات' : 'ثبت گزارش') }}
          </button>
          <button @click="$router.back()"
            class="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition-colors">
            انصراف
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { useApi } from '../composables/useApi'
import PersianDatePicker from '../components/PersianDatePicker.vue'

const api = useApi()
const router = useRouter()
const route = useRoute()
const isEdit = computed(() => !!route.params.id)
const categories = ref([])
const baseUsers = ref([])
const loading = ref(false)
const error = ref('')

const form = ref({
  title: '',
  category_id: '',
  report_date: '',
  start_time: '09:00',
  end_time: '17:00',
  description: '',
  participants: [],
})

onMounted(async () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [cData, uData] = await Promise.all([
    api.get('/categories'),
    api.get(`/users/base/${user.base?.id || 1}`)
  ])
  if (cData?.categories) categories.value = cData.categories
  if (uData?.users) baseUsers.value = uData.users

  if (isEdit.value) {
    const rData = await api.get(`/reports/${route.params.id}`)
    if (rData?.report) {
      const r = rData.report
      form.value = {
        title: r.title,
        category_id: r.category_id,
        report_date: r.report_date,
        start_time: r.start_time?.slice(0, 5),
        end_time: r.end_time?.slice(0, 5),
        description: r.description,
        participants: r.participants?.map(p => p.id) || [],
      }
    }
  }
})

async function submit() {
  if (!form.value.title || !form.value.category_id || !form.value.report_date) {
    error.value = 'عنوان، دسته‌بندی و تاریخ الزامی است'
    return
  }
  error.value = ''
  loading.value = true
  const data = isEdit.value
    ? await api.put(`/reports/${route.params.id}`, form.value)
    : await api.post('/reports', form.value)
  loading.value = false
  if (data?.report) router.push(`/app/reports/${data.report.id}`)
  else error.value = data?.message || 'خطا در ذخیره گزارش'
}
</script>
