<template>
  <div>
    <!-- فیلترها -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="flex flex-wrap gap-2 flex-1">
          <select v-model="filter.status" @change="fetchReports"
            class="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-indigo-400 bg-white flex-1 min-w-0">
            <option value="">همه وضعیت‌ها</option>
            <option value="draft">پیش‌نویس</option>
            <option value="submitted">ارسال شده</option>
          </select>
          <select v-model="filter.category_id" @change="fetchReports"
            class="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-indigo-400 bg-white flex-1 min-w-0">
            <option value="">همه دسته‌بندی‌ها</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
          </select>
        </div>
        <RouterLink to="/app/reports/create"
          class="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors whitespace-nowrap">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          گزارش جدید
        </RouterLink>
      </div>
    </div>

    <!-- لیست -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div v-if="loading" class="text-center py-12 text-gray-400 text-sm">در حال بارگذاری...</div>
      <div v-else-if="reports.length === 0" class="text-center py-12">
        <svg class="w-12 h-12 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>
        <p class="text-sm text-gray-400">گزارشی یافت نشد</p>
      </div>
      <div v-else class="divide-y divide-gray-50">
        <div v-for="report in reports" :key="report.id"
          class="flex items-center gap-3 px-4 sm:px-5 py-4 hover:bg-gray-50 cursor-pointer transition-colors"
          @click="$router.push(`/app/reports/${report.id}`)">
          <!-- آیکون وضعیت -->
          <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            :class="report.status === 'submitted' ? 'bg-blue-50' : 'bg-amber-50'">
            <svg class="w-4.5 h-4.5 w-5 h-5" :class="report.status === 'submitted' ? 'text-blue-500' : 'text-amber-500'"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">{{ report.title }}</p>
            <p class="text-xs text-gray-400 mt-0.5 truncate">
              {{ report.report_date }} &bull; {{ report.category?.name }}
            </p>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0"
            :class="statusClass(report.status)">
            {{ statusLabel(report.status) }}
          </span>
          <svg class="w-4 h-4 text-gray-300 flex-shrink-0 hidden sm:block rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- بارگذاری بیشتر -->
    <div v-if="total > reports.length" class="mt-4 text-center">
      <button @click="loadMore"
        class="px-6 py-2.5 text-sm text-indigo-600 border border-indigo-200 rounded-xl hover:bg-indigo-50 transition-colors font-medium">
        بارگذاری بیشتر ({{ total }} گزارش)
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useApi } from '../composables/useApi'

const api = useApi()
const reports = ref([])
const categories = ref([])
const loading = ref(true)
const total = ref(0)
const page = ref(1)
const filter = ref({ status: '', category_id: '' })

onMounted(async () => {
  const cData = await api.get('/categories')
  if (cData?.categories) categories.value = cData.categories
  await fetchReports()
})

async function fetchReports() {
  loading.value = true
  page.value = 1
  const data = await api.get(`/reports?${buildParams()}`)
  if (data?.data) { reports.value = data.data; total.value = data.total || 0 }
  loading.value = false
}

async function loadMore() {
  page.value++
  const data = await api.get(`/reports?${buildParams()}`)
  if (data?.data) reports.value.push(...data.data)
}

function buildParams() {
  const p = new URLSearchParams()
  if (filter.value.status) p.append('status', filter.value.status)
  if (filter.value.category_id) p.append('category_id', filter.value.category_id)
  p.append('page', page.value)
  return p.toString()
}

function statusLabel(s) { return { draft: 'پیش‌نویس', submitted: 'ارسال شده', approved: 'تایید شده' }[s] || s }
function statusClass(s) { return { draft: 'bg-amber-100 text-amber-700', submitted: 'bg-blue-100 text-blue-700', approved: 'bg-green-100 text-green-700' }[s] || 'bg-gray-100 text-gray-600' }
</script>
