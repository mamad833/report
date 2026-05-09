<template>
  <div class="relative" ref="wrapper">
    <!-- input -->
    <button type="button" @click.stop="isOpen = !isOpen"
      class="w-full px-4 py-2.5 text-sm border rounded-xl outline-none flex items-center justify-between bg-white transition-all"
      :class="isOpen ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-gray-200 hover:border-gray-300'">
      <span :class="displayValue ? 'text-gray-800' : 'text-gray-400'">
        {{ displayValue || placeholder }}
      </span>
      <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    </button>

    <!-- تقویم -->
    <div v-if="isOpen" @click.stop
      class="absolute top-full mt-1 right-0 z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-72"
      dir="rtl">

      <!-- ناوبری -->
      <div class="flex items-center justify-between mb-3">
        <button type="button" @click.stop="go(1)"
          class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100">
          <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <div class="flex items-center gap-1">
          <select v-model.number="vm" @click.stop
            class="text-sm font-bold text-gray-700 bg-transparent border-none outline-none cursor-pointer">
            <option v-for="(n,i) in monthNames" :key="i" :value="i+1">{{ n }}</option>
          </select>
          <select v-model.number="vy" @click.stop
            class="text-sm font-bold text-gray-700 bg-transparent border-none outline-none cursor-pointer">
            <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
          </select>
        </div>
        <button type="button" @click.stop="go(-1)"
          class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100">
          <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      <!-- هدر هفته -->
      <div class="grid grid-cols-7 mb-1">
        <div v-for="d in ['ش','ی','د','س','چ','پ','ج']" :key="d"
          class="text-center text-xs font-medium text-gray-400 py-1">{{ d }}</div>
      </div>

      <!-- روزها -->
      <div class="grid grid-cols-7 gap-0.5">
        <template v-for="(cell, i) in cells" :key="i">
          <div v-if="!cell.day" class="aspect-square"></div>
          <button v-else type="button" @click.stop="pick(cell)"
            class="aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-colors"
            :class="cellClass(cell)">
            {{ cell.day }}
          </button>
        </template>
      </div>

      <!-- امروز -->
      <div class="mt-3 pt-3 border-t border-gray-100">
        <button type="button" @click.stop="pickToday"
          class="w-full text-xs text-indigo-600 font-medium hover:bg-indigo-50 py-1.5 rounded-lg transition-colors">
          امروز
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'انتخاب تاریخ' },
})
const emit = defineEmits(['update:modelValue'])

const wrapper = ref(null)
const isOpen = ref(false)
const vy = ref(1403)
const vm = ref(1)
const sy = ref(0), sm = ref(0), sd = ref(0)

const monthNames = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند']
const years = Array.from({ length: 41 }, (_, i) => 1380 + i)

function toJalali(gy, gm, gd) {
  const g_d = [31,(gy%4==0&&gy%100!=0)||gy%400==0?29:28,31,30,31,30,31,31,30,31,30,31]
  let jy = gy - 1600; gy -= 1600
  let gy2 = gm > 2 ? gy + 1 : gy
  let g_day = 365*gy + Math.floor((gy2+3)/4) - Math.floor((gy2+99)/100) + Math.floor((gy2+399)/400)
  for (let i = 0; i < gm-1; i++) g_day += g_d[i]
  g_day += gd - 1
  let j_day = g_day - 79
  let j_np = Math.floor(j_day/12053); j_day %= 12053
  jy = 979 + 33*j_np + 4*Math.floor(j_day/1461); j_day %= 1461
  if (j_day >= 366) { jy += Math.floor((j_day-1)/365); j_day = (j_day-1)%365 }
  const j_d = [31,31,31,31,31,31,30,30,30,30,30,j_day>=365?30:29]
  let jm = 0
  for (; jm < 11 && j_day >= j_d[jm]; jm++) j_day -= j_d[jm]
  return [jy, jm+1, j_day+1]
}

function toGregorian(jy, jm, jd) {
  jy += 1595
  let days = -355779 + 365*jy + Math.floor(jy/33)*8 + Math.floor((jy%33+3)/4) + jd
  if (jm <= 6) days += (jm-1)*31
  else days += (jm-7)*30 + 186
  let gy = 400*Math.floor(days/146097); days %= 146097
  if (days > 36524) { gy += 100*Math.floor(--days/36524); days %= 36524; if (days >= 365) days++ }
  gy += 4*Math.floor(days/1461); days %= 1461
  if (days > 365) { gy += Math.floor((days-1)/365); days = (days-1)%365 }
  let gd = days + 1
  const sal = [0,31,(gy%4==0&&gy%100!=0)||gy%400==0?29:28,31,30,31,30,31,31,30,31,30,31]
  let gm = 0
  for (; gm < 13 && gd > sal[gm]; gm++) gd -= sal[gm]
  return [gy, gm, gd]
}

function monthLen(jy, jm) {
  if (jm <= 6) return 31
  if (jm <= 11) return 30
  const [gy] = toGregorian(jy, 12, 29)
  return ((gy%4==0&&gy%100!=0)||gy%400==0) ? 30 : 29
}

function firstWeekDay(jy, jm) {
  const [gy, gm, gd] = toGregorian(jy, jm, 1)
  return (new Date(gy, gm-1, gd).getDay() + 1) % 7
}

const cells = computed(() => {
  const res = []
  const first = firstWeekDay(vy.value, vm.value)
  const len = monthLen(vy.value, vm.value)
  for (let i = 0; i < first; i++) res.push({ day: 0 })
  for (let d = 1; d <= len; d++) res.push({ day: d, y: vy.value, m: vm.value })
  return res
})

const displayValue = computed(() => {
  if (!sd.value) return ''
  return `${sy.value}/${String(sm.value).padStart(2,'0')}/${String(sd.value).padStart(2,'0')}`
})

function cellClass(cell) {
  const isSel = cell.day === sd.value && cell.m === sm.value && cell.y === sy.value
  const now = new Date()
  const [ty, tm, td] = toJalali(now.getFullYear(), now.getMonth()+1, now.getDate())
  const isToday = cell.day === td && cell.m === tm && cell.y === ty
  if (isSel) return 'bg-indigo-600 text-white'
  if (isToday) return 'bg-indigo-50 text-indigo-600'
  return 'text-gray-700 hover:bg-gray-100'
}

function pick(cell) {
  sy.value = cell.y; sm.value = cell.m; sd.value = cell.day
  const [gy, gm, gd] = toGregorian(cell.y, cell.m, cell.day)
  emit('update:modelValue', `${gy}-${String(gm).padStart(2,'0')}-${String(gd).padStart(2,'0')}`)
  isOpen.value = false
}

function pickToday() {
  const now = new Date()
  const [jy, jm, jd] = toJalali(now.getFullYear(), now.getMonth()+1, now.getDate())
  vy.value = jy; vm.value = jm
  pick({ day: jd, y: jy, m: jm })
}

function go(dir) {
  vm.value += dir
  if (vm.value > 12) { vm.value = 1; vy.value++ }
  if (vm.value < 1) { vm.value = 12; vy.value-- }
}

function onOutside(e) {
  if (wrapper.value && !wrapper.value.contains(e.target)) isOpen.value = false
}

watch(() => props.modelValue, (val) => {
  if (!val) return
  const p = val.split('-').map(Number)
  if (p.length === 3) {
    const [jy, jm, jd] = toJalali(p[0], p[1], p[2])
    sy.value = jy; sm.value = jm; sd.value = jd
    vy.value = jy; vm.value = jm
  }
}, { immediate: true })

onMounted(() => {
  document.addEventListener('click', onOutside)
  if (!props.modelValue) {
    const now = new Date()
    const [jy, jm] = toJalali(now.getFullYear(), now.getMonth()+1, now.getDate())
    vy.value = jy; vm.value = jm
  }
})
onUnmounted(() => document.removeEventListener('click', onOutside))
</script>
