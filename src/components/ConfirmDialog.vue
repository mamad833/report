<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="fixed inset-0 z-[9998] flex items-center justify-center p-4" dir="rtl">
        <div class="absolute inset-0 bg-black/40" @click="$emit('update:modelValue', false)"/>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
          <div class="flex items-start gap-4 mb-5">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              :class="type === 'danger' ? 'bg-red-100' : 'bg-amber-100'">
              <svg class="w-5 h-5" :class="type === 'danger' ? 'text-red-600' : 'text-amber-600'"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-sm font-bold text-gray-800 mb-1">{{ title }}</h3>
              <p class="text-sm text-gray-500">{{ message }}</p>
            </div>
          </div>
          <div class="flex gap-3">
            <button @click="confirm"
              class="flex-1 py-2.5 text-sm font-semibold rounded-xl transition-colors text-white"
              :class="type === 'danger' ? 'bg-red-600 hover:bg-red-700' : 'bg-amber-500 hover:bg-amber-600'">
              {{ confirmText }}
            </button>
            <button @click="$emit('update:modelValue', false)"
              class="flex-1 py-2.5 text-sm font-medium rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors">
              انصراف
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  modelValue: Boolean,
  title: { type: String, default: 'تأیید عملیات' },
  message: { type: String, default: 'آیا مطمئن هستید؟' },
  confirmText: { type: String, default: 'تأیید' },
  type: { type: String, default: 'danger' },
})
const emit = defineEmits(['update:modelValue', 'confirm'])
function confirm() {
  emit('confirm')
  emit('update:modelValue', false)
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
