<template>
  <div>
    <div v-if="loading" class="text-center py-12 text-gray-400 text-sm">در حال بارگذاری...</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      <div v-for="cat in categories" :key="cat.id"
        class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4 hover:border-indigo-200 hover:shadow-md transition-all">
        <div class="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
          </svg>
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <p class="text-sm font-bold text-gray-800 truncate">{{ cat.name }}</p>
            <span v-if="!cat.is_active" class="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full flex-shrink-0">غیرفعال</span>
          </div>
          <p class="text-xs text-gray-400 leading-relaxed">{{ cat.description || 'بدون توضیحات' }}</p>
          <p class="text-xs text-gray-300 mt-1.5">ایجاد توسط: {{ cat.creator?.name }}</p>
        </div>
      </div>
      <div v-if="categories.length === 0" class="col-span-full text-center py-12 text-gray-400 text-sm">
        دسته‌بندی‌ای یافت نشد
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useApi } from '../composables/useApi'

const api = useApi()
const categories = ref([])
const loading = ref(true)

onMounted(async () => {
  const data = await api.get('/categories')
  if (data?.categories) categories.value = data.categories
  loading.value = false
})
</script>
