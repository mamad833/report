<template>
  <div>
    <!-- کارت‌های آماری -->
    <div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 mb-6">
      <div v-for="stat in stats" :key="stat.label"
        class="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-2">
        <div class="w-9 h-9 rounded-xl flex items-center justify-center" :class="stat.bg">
          <svg class="w-5 h-5" :class="stat.color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="stat.icon"/>
          </svg>
        </div>
        <div>
          <p class="text-xl font-bold text-gray-800">{{ stat.value }}</p>
          <p class="text-xs text-gray-400 leading-tight">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
      <!-- دسته‌بندی -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 class="text-sm font-bold text-gray-700 mb-4">گزارش‌ها بر اساس دسته‌بندی</h3>
        <div v-if="loadingCharts" class="text-center py-6 text-gray-400 text-sm">در حال بارگذاری...</div>
        <div v-else class="space-y-3">
          <div v-for="item in byCategory" :key="item.category_id">
            <div class="flex items-center justify-between mb-1">
              <span class="text-xs text-gray-600 truncate ml-2">{{ item.category_name }}</span>
              <span class="text-xs font-bold text-gray-700 flex-shrink-0">{{ item.total }}</span>
            </div>
            <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div class="h-full bg-indigo-500 rounded-full transition-all duration-700"
                :style="{ width: `${maxCategory ? (item.total / maxCategory) * 100 : 0}%` }"></div>
            </div>
          </div>
          <p v-if="byCategory.length === 0" class="text-xs text-gray-400 text-center py-4">داده‌ای موجود نیست</p>
        </div>
      </div>

      <!-- وضعیت -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 class="text-sm font-bold text-gray-700 mb-4">وضعیت گزارش‌ها</h3>
        <div v-if="loadingCharts" class="text-center py-6 text-gray-400 text-sm">در حال بارگذاری...</div>
        <div v-else class="space-y-3">
          <div v-for="item in byStatus" :key="item.status"
            class="flex items-center justify-between p-3 rounded-xl"
            :class="statusBg(item.status)">
            <span class="text-sm font-medium" :class="statusColor(item.status)">{{ item.status_label }}</span>
            <span class="text-xl font-bold" :class="statusColor(item.status)">{{ item.total }}</span>
          </div>
          <p v-if="byStatus.length === 0" class="text-xs text-gray-400 text-center py-4">داده‌ای موجود نیست</p>
        </div>
      </div>
    </div>

    <!-- آخرین گزارش‌ها -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm">
      <div class="flex items-center justify-between px-5 py-4 border-b border-gray-50">
        <h3 class="text-sm font-bold text-gray-700">آخرین گزارش‌ها</h3>
        <RouterLink to="/app/reports" class="text-xs text-indigo-600 hover:underline font-medium">مشاهده همه</RouterLink>
      </div>
      <div v-if="loadingRecent" class="text-center py-10 text-gray-400 text-sm">در حال بارگذاری...</div>
      <div v-else-if="recentReports.length === 0" class="text-center py-10 text-gray-400 text-sm">هنوز گزارشی ثبت نشده</div>
      <div v-else class="divide-y divide-gray-50">
        <div v-for="report in recentReports" :key="report.id"
          class="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 cursor-pointer transition-colors"
          @click="$router.push(`/app/reports/${report.id}`)">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-700 truncate">{{ report.title }}</p>
            <p class="text-xs text-gray-400 mt-0.5 truncate">
              {{ report.report_date }} &bull; {{ report.category?.name }}
            </p>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0"
            :class="statusClass(report.status)">
            {{ statusLabel(report.status) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useApi } from '../composables/useApi'

const api = useApi()
const loadingCharts = ref(true)
const loadingRecent = ref(true)
const recentReports = ref([])
const byCategory = ref([])
const byStatus = ref([])

const stats = ref([
  { label: 'کل گزارش‌ها', value: '—', bg: 'bg-indigo-50', color: 'text-indigo-600', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { label: 'پیش‌نویس', value: '—', bg: 'bg-amber-50', color: 'text-amber-600', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
  { label: 'ارسال شده', value: '—', bg: 'bg-green-50', color: 'text-green-600', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { label: 'امروز', value: '—', bg: 'bg-blue-50', color: 'text-blue-600', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { label: 'این هفته', value: '—', bg: 'bg-purple-50', color: 'text-purple-600', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { label: 'این ماه', value: '—', bg: 'bg-rose-50', color: 'text-rose-600', icon: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z' },
])

const maxCategory = computed(() => Math.max(...byCategory.value.map(i => i.total), 1))

onMounted(async () => {
  const [statsData, catData, statusData, recentData] = await Promise.all([
    api.get('/dashboard/statistics'),
    api.get('/dashboard/reports-by-category'),
    api.get('/dashboard/reports-by-status'),
    api.get('/dashboard/recent-reports'),
  ])
  if (statsData?.statistics) {
    const s = statsData.statistics
    stats.value[0].value = s.total_reports
    stats.value[1].value = s.draft_reports
    stats.value[2].value = s.submitted_reports
    stats.value[3].value = s.today_reports
    stats.value[4].value = s.week_reports
    stats.value[5].value = s.month_reports
  }
  if (catData?.reports_by_category) byCategory.value = catData.reports_by_category
  if (statusData?.reports_by_status) byStatus.value = statusData.reports_by_status
  loadingCharts.value = false
  if (recentData?.recent_reports) recentReports.value = recentData.recent_reports
  loadingRecent.value = false
})

function statusLabel(s) { return { draft: 'پیش‌نویس', submitted: 'ارسال شده', approved: 'تایید شده' }[s] || s }
function statusClass(s) { return { draft: 'bg-amber-100 text-amber-700', submitted: 'bg-blue-100 text-blue-700', approved: 'bg-green-100 text-green-700' }[s] || 'bg-gray-100 text-gray-600' }
function statusBg(s) { return { draft: 'bg-amber-50', submitted: 'bg-blue-50', approved: 'bg-green-50' }[s] || 'bg-gray-50' }
function statusColor(s) { return { draft: 'text-amber-700', submitted: 'text-blue-700', approved: 'text-green-700' }[s] || 'text-gray-600' }
</script>
