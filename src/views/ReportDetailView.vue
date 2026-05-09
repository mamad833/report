<template>
  <div class="max-w-2xl mx-auto">
    <div v-if="loading" class="text-center py-12 text-gray-400 text-sm">در حال بارگذاری...</div>

    <div v-else class="space-y-4">

      <!-- هدر -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div class="flex items-start justify-between gap-3 mb-4">
          <h2 class="text-base font-bold text-gray-800 leading-snug">{{ report.title }}</h2>
          <span class="text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0"
            :class="statusClass(report.status)">
            {{ statusLabel(report.status) }}
          </span>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div class="bg-gray-50 rounded-xl p-3">
            <p class="text-xs text-gray-400 mb-1">تاریخ</p>
            <p class="text-sm font-semibold text-gray-700">{{ report.report_date }}</p>
          </div>
          <div class="bg-gray-50 rounded-xl p-3">
            <p class="text-xs text-gray-400 mb-1">شروع</p>
            <p class="text-sm font-semibold text-gray-700">{{ report.start_time }}</p>
          </div>
          <div class="bg-gray-50 rounded-xl p-3">
            <p class="text-xs text-gray-400 mb-1">پایان</p>
            <p class="text-sm font-semibold text-gray-700">{{ report.end_time }}</p>
          </div>
        </div>
        <div v-if="report.editable_until && report.status === 'submitted'"
          class="mt-3 flex items-center gap-2 text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-xl">
          <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          قابل ویرایش تا: {{ formatDateTime(report.editable_until) }}
        </div>
      </div>

      <!-- توضیحات -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">توضیحات</p>
        <p class="text-sm text-gray-700 leading-relaxed">{{ report.description || '—' }}</p>
      </div>

      <!-- شرکت‌کنندگان -->
      <div v-if="report.participants?.length" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">شرکت‌کنندگان</p>
        <div class="flex flex-wrap gap-2">
          <span v-for="p in report.participants" :key="p.id"
            class="text-xs bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-medium">
            {{ p.name }}
          </span>
        </div>
      </div>

      <!-- پیوست‌ها -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide">پیوست‌ها</p>
          <label class="flex items-center gap-1.5 text-xs text-indigo-600 cursor-pointer hover:text-indigo-700 font-medium bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            آپلود فایل
            <input type="file" class="hidden" @change="uploadFile" accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"/>
          </label>
        </div>
        <div v-if="report.attachments?.length" class="space-y-2">
          <div v-for="att in report.attachments" :key="att.id"
            class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl group">
            <svg class="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>
            </svg>
            <span class="text-sm text-gray-700 flex-1 truncate">{{ att.file_name }}</span>
            <span class="text-xs text-gray-400 hidden sm:block">{{ formatSize(att.file_size) }}</span>
            <button @click="deleteAttachment(att.id)"
              class="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all p-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>
        <p v-else class="text-xs text-gray-400 py-2">فایلی پیوست نشده</p>
        <p v-if="uploadMsg" class="text-xs text-green-600 mt-2 font-medium flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
          {{ uploadMsg }}
        </p>
      </div>

      <!-- دکمه‌ها -->
      <div class="flex gap-3" v-if="report.is_editable || report.status === 'draft'">
        <RouterLink :to="`/app/reports/${report.id}/edit`"
          class="flex-1 py-2.5 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition-colors">
          ویرایش
        </RouterLink>
        <button v-if="report.status === 'draft'" @click="submitReport" :disabled="submitting"
          class="flex-1 flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-50">
          <svg v-if="submitting" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
          </svg>
          {{ submitting ? 'در حال ارسال...' : 'ارسال گزارش' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useApi } from '../composables/useApi'

const api = useApi()
const route = useRoute()
const report = ref({})
const loading = ref(true)
const submitting = ref(false)
const uploadMsg = ref('')

onMounted(async () => { await loadReport() })

async function loadReport() {
  const data = await api.get(`/reports/${route.params.id}`)
  if (data?.report) report.value = data.report
  loading.value = false
}

async function submitReport() {
  submitting.value = true
  const data = await api.post(`/reports/${route.params.id}/submit`)
  if (data?.report) report.value = data.report
  submitting.value = false
}

async function uploadFile(e) {
  const file = e.target.files[0]
  if (!file) return
  uploadMsg.value = ''
  const data = await api.upload(`/reports/${route.params.id}/attachments`, file)
  if (data?.attachment) { uploadMsg.value = 'فایل با موفقیت آپلود شد'; await loadReport() }
}

async function deleteAttachment(attachmentId) {
  await api.delete(`/reports/${route.params.id}/attachments/${attachmentId}`)
  await loadReport()
}

function formatSize(bytes) {
  if (!bytes) return ''
  if (bytes < 1024*1024) return `${(bytes/1024).toFixed(1)} KB`
  return `${(bytes/(1024*1024)).toFixed(1)} MB`
}

function formatDateTime(val) {
  if (!val) return ''
  const d = new Date(val)
  const date = d.toLocaleDateString('fa-IR')
  const time = d.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
  return `${date} ساعت ${time}`
}

function statusLabel(s) { return { draft: 'پیش‌نویس', submitted: 'ارسال شده', approved: 'تایید شده' }[s] || s }
function statusClass(s) { return { draft: 'bg-amber-100 text-amber-700', submitted: 'bg-blue-100 text-blue-700', approved: 'bg-green-100 text-green-700' }[s] || 'bg-gray-100 text-gray-600' }
</script>
