<template>
  <div class="mb-2" v-bind="$attrs">
    <label 
      v-if="label"
      :for="inputId"
      class="block text-sm font-bold text-gray-700 mb-2 tracking-tight"
    >
      {{ label }}
    </label>

    <div class="relative">
      <textarea
        v-if="type === 'textarea'"
        :id="inputId"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :rows="rows"
        :class="[
          'w-full py-3 px-4 bg-white border rounded-xl focus:outline-none focus:border-black transition-all text-sm resize-none font-medium',
          disabled ? 'opacity-50 cursor-not-allowed bg-gray-50' : '',
          (hasError || (errorMessage && showError)) ? 'border-red-400 ring-1 ring-red-400' : 'border-gray-200 text-gray-900 hover:border-gray-300'
        ]"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      
      <input
        v-else
        :id="inputId"
        ref="inputRef"
        :type="computedType" 
        :value="displayValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly || type === 'date' || type === 'time' || type === 'datetime-local'"
        :autocomplete="autocomplete"
        :class="[
          'w-full py-3 bg-white border rounded-xl focus:outline-none focus:border-black transition-all text-sm font-medium',
          type === 'password' ? 'pl-4 pr-12' : 'px-4',
          disabled ? 'opacity-50 cursor-not-allowed bg-gray-50' : '',
          (type === 'date' || type === 'time' || type === 'datetime-local') ? 'cursor-pointer' : '',
          (hasError || (errorMessage && showError)) ? 'border-red-400 ring-1 ring-red-400' : 'border-gray-200 text-gray-900 hover:border-gray-300'
        ]"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        @click="handleInputClick"
      />
      
      <button 
        v-if="type === 'password'"
        type="button" 
        @click="togglePasswordVisibility" 
        class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors z-20"
      >
        <EyeOff v-if="showPassword" class="w-5 h-5" />
        <Eye v-else class="w-5 h-5" />
      </button>
      
      <div 
        v-if="$slots.right && type !== 'password' && type !== 'date' && type !== 'time' && type !== 'datetime-local'" 
        class="absolute right-4 top-1/2 -translate-y-1/2 z-20"
      >
        <slot name="right" />
      </div>
    </div>
    
    <Transition name="slide-fade">
      <p v-if="errorMessage && showError" class="text-xs font-bold text-red-500 mt-2 ml-1">
        {{ errorMessage }}
      </p>
    </Transition>
  </div>
  
  <Teleport to="body">
    <!-- Date Picker -->
    <Transition name="picker-fade">
      <div 
        v-if="showDatePicker"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        @click="closeDatePicker"
      >
        <div 
          class="bg-white rounded-3xl w-full max-w-xs overflow-hidden transform border border-gray-100 shadow-2xl"
          @click.stop
        >
          <!-- Header -->
          <div class="bg-gray-900 p-8 text-white">
            <h3 class="text-xs font-black tracking-widest opacity-60 mb-2">Select Date</h3>
            <p class="text-xl font-black tracking-tight">
              {{ selectedDate ? formatDateDisplay(selectedDate) : 'Calendar' }}
            </p>
          </div>
          
          <div class="p-8">
            <!-- Navigation -->
            <div class="flex items-center justify-between mb-8">
              <button 
                type="button" 
                @click.stop="prevMonth" 
                class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-all border border-gray-100"
              >
                <ChevronLeft class="w-5 h-5" />
              </button>
              
              <div class="text-sm font-black text-gray-900 tracking-tight">
                {{ months[currentMonth] }} {{ currentYear }}
              </div>
              
              <button 
                type="button" 
                @click.stop="nextMonth" 
                class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-all border border-gray-100"
              >
                <ChevronRight class="w-5 h-5" />
              </button>
            </div>
            
            <!-- Calendar Grid -->
            <div class="grid grid-cols-7 gap-1 mb-4">
              <div v-for="d in ['S','M','T','W','T','F','S']" :key="d" class="text-center text-xs font-black text-gray-400 py-1">{{ d }}</div>
            </div>
            
            <div class="grid grid-cols-7 gap-2">
              <button 
                v-for="(day, i) in calendarDays" 
                :key="i" 
                type="button" 
                :disabled="!day.isCurrentMonth"
                :class="[
                  'aspect-square flex items-center justify-center text-xs font-bold rounded-xl transition-all',
                  day.isCurrentMonth ? 'hover:bg-gray-100 cursor-pointer' : 'text-gray-100 pointer-events-none',
                  day.isToday && !day.isSelected ? 'text-black bg-gray-50' : '',
                  day.isSelected ? 'bg-black text-white' : 'text-gray-700'
                ]"
                @click.stop="selectDay(day)"
              >
                {{ day.date }}
              </button>
            </div>
          </div>
          
          <!-- Footer Actions -->
          <div class="px-8 pb-8 pt-2 flex items-center gap-3">
             <button 
              type="button" 
              @click.stop="setToday" 
              class="flex-1 py-3.5 text-xs font-bold border border-gray-100 hover:bg-gray-50 rounded-xl transition-all"
            >
              Today
            </button>
            <button 
              type="button" 
              @click.stop="clearDateValue" 
              class="flex-1 py-3.5 text-xs font-bold bg-black text-white rounded-xl transition-all hover:bg-gray-800"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </Transition>
    
    <!-- Time Picker -->
    <Transition name="picker-fade">
      <div 
        v-if="showTimePicker"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        @click="closeTimePicker"
      >
        <div 
          class="bg-white rounded-3xl w-full max-w-sm overflow-hidden transform border border-gray-100 shadow-2xl"
          @click.stop
        >
          <div class="bg-gray-900 p-8 text-white">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-sm font-black tracking-widest opacity-60">Set Time</h3>
              <button 
                type="button" 
                @click.stop="closeTimePicker"
                class="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-xl transition-all"
              >
                <X class="w-5 h-5 text-white" />
              </button>
            </div>
            <p class="text-3xl font-black tracking-tight">
              {{ selectedHour }}:{{ selectedMinute }} {{ selectedPeriod }}
            </p>
          </div>
          
          <div class="p-10">
            <div class="flex items-center justify-center gap-6 mb-10">
              <div class="flex flex-col items-center">
                <button type="button" @click.stop="incHour" class="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-xl mb-4 transition-all group">
                  <ChevronUp class="w-6 h-6 group-hover:-translate-y-0.5 transition-transform" />
                </button>
                <input 
                  type="text" 
                  v-model="selectedHour" 
                  @blur="valHour" 
                  @focus="handleFocusSelect" 
                  @click.stop 
                  maxlength="2"
                  class="w-20 text-center text-4xl font-black bg-gray-50 border-2 border-transparent focus:border-black rounded-2xl py-6 transition-all"
                />
                <button type="button" @click.stop="decHour" class="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-xl mt-4 transition-all group">
                  <ChevronDown class="w-6 h-6 group-hover:translate-y-0.5 transition-transform" />
                </button>
              </div>
              
              <span class="text-4xl font-black text-gray-300">:</span>
              
              <div class="flex flex-col items-center">
                <button type="button" @click.stop="incMin" class="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-xl mb-4 transition-all group">
                  <ChevronUp class="w-6 h-6 group-hover:-translate-y-0.5 transition-transform" />
                </button>
                <input 
                  type="text" 
                  v-model="selectedMinute" 
                  @blur="valMin" 
                  @focus="handleFocusSelect" 
                  @click.stop 
                  maxlength="2"
                  class="w-20 text-center text-4xl font-black bg-gray-50 border-2 border-transparent focus:border-black rounded-2xl py-6 transition-all"
                />
                <button type="button" @click.stop="decMin" class="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-xl mt-4 transition-all group">
                  <ChevronDown class="w-6 h-6 group-hover:translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
            
            <div class="flex gap-4">
              <button 
                type="button" 
                @click.stop="setPeriod('AM')"
                :class="[
                  'flex-1 py-5 text-lg font-black rounded-2xl transition-all',
                  selectedPeriod === 'AM' 
                    ? 'bg-black text-white' 
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                ]"
              >
                AM
              </button>
              <button 
                type="button" 
                @click.stop="setPeriod('PM')"
                :class="[
                  'flex-1 py-5 text-lg font-black rounded-2xl transition-all',
                  selectedPeriod === 'PM' 
                    ? 'bg-black text-white' 
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                ]"
              >
                PM
              </button>
            </div>
          </div>
          
          <div class="px-10 pb-10 flex justify-between gap-4">
            <button 
              type="button" 
              @click.stop="setNow"
              class="px-6 py-3.5 text-sm font-black border-2 border-black rounded-xl transition-all hover:bg-black hover:text-white"
            >
              Now
            </button>
            <div class="flex gap-3 flex-1">
              <button 
                type="button" 
                @click.stop="clearTimeValue"
                class="flex-1 py-3.5 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-xl"
              >
                Clear
              </button>
              <button 
                type="button" 
                @click.stop="confirmTimeValue"
                class="flex-1 py-3.5 text-sm font-black text-white bg-black hover:bg-gray-800 rounded-xl"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
    
    <!-- DateTime Picker -->
    <Transition name="picker-fade">
      <div 
        v-if="showDateTimePicker"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
        @click="closeDateTimePicker"
      >
        <div 
          class="bg-white rounded-3xl w-full max-w-4xl my-8 overflow-hidden transform border border-gray-100 shadow-2xl"
          @click.stop
        >
          <div class="bg-gray-900 p-8 text-white">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-sm font-black tracking-widest opacity-60">Schedule Product</h3>
              <button 
                type="button" 
                @click.stop="closeDateTimePicker"
                class="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-xl transition-all"
              >
                <X class="w-6 h-6" />
              </button>
            </div>
            <p class="text-2xl font-black tracking-tight">
              {{ dtSelectedDate ? `${formatDateDisplay(dtSelectedDate)} • ${selectedHour}:${selectedMinute} ${selectedPeriod}` : 'Select Date & Time' }}
            </p>
          </div>
          
          <div class="p-8 md:p-12 grid md:grid-cols-2 gap-12">
            <div>
              <h4 class="text-xs font-black tracking-widest text-gray-400 mb-8 flex items-center gap-3">
                <Calendar class="w-5 h-5" />
                DATE SELECTION
              </h4>
              
              <div class="flex items-center justify-between mb-8">
                <button type="button" @click.stop="prevMonth" class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-xl border border-gray-100">
                  <ChevronLeft class="w-5 h-5" />
                </button>
                <div class="flex gap-2">
                  <select v-model="currentMonth" @click.stop class="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-black text-xs outline-none focus:border-black transition-all">
                    <option v-for="(m, i) in months" :key="i" :value="i">{{ m.slice(0,3) }}</option>
                  </select>
                  <select v-model="currentYear" @click.stop class="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-black text-xs outline-none focus:border-black transition-all">
                    <option v-for="y in yearRange" :key="y" :value="y">{{ y }}</option>
                  </select>
                </div>
                <button type="button" @click.stop="nextMonth" class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-xl border border-gray-100">
                  <ChevronRight class="w-5 h-5" />
                </button>
              </div>
              
              <div class="grid grid-cols-7 gap-1 mb-2">
                <div v-for="d in weekDays" :key="d" class="text-center text-[10px] font-black text-gray-400 py-1">{{ d }}</div>
              </div>
              <div class="grid grid-cols-7 gap-2">
                <button 
                  v-for="(day, i) in dtCalendarDays" 
                  :key="i" 
                  type="button" 
                  :disabled="!day.isCurrentMonth"
                  :class="[
                    'aspect-square flex items-center justify-center text-xs font-bold rounded-xl transition-all',
                    day.isCurrentMonth ? 'hover:bg-gray-100 cursor-pointer' : 'text-gray-100 pointer-events-none',
                    day.isToday && !day.isSelected ? 'text-black bg-gray-50' : '',
                    day.isSelected ? 'bg-black text-white' : 'text-gray-700'
                  ]"
                  @click.stop="selectDTDay(day)"
                >
                  {{ day.date }}
                </button>
              </div>
            </div>
            
            <div>
              <h4 class="text-xs font-black tracking-widest text-gray-400 mb-10 flex items-center gap-3">
                <Clock class="w-5 h-5" />
                TIME SELECTION
              </h4>
              
              <div class="flex items-center justify-center gap-6 mb-10">
                <div class="flex flex-col items-center">
                  <button type="button" @click.stop="incHour" class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg mb-4">
                    <ChevronUp class="w-5 h-5" />
                  </button>
                  <input 
                    type="text" 
                    v-model="selectedHour" 
                    @blur="valHour" 
                    @focus="handleFocusSelect" 
                    @click.stop 
                    maxlength="2"
                    class="w-20 text-center text-4xl font-black bg-gray-50 border-2 border-transparent focus:border-black rounded-2xl py-6 outline-none transition-all"
                  />
                  <button type="button" @click.stop="decHour" class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg mt-4">
                    <ChevronDown class="w-5 h-5" />
                  </button>
                </div>
                <span class="text-5xl font-black text-gray-200">:</span>
                <div class="flex flex-col items-center">
                  <button type="button" @click.stop="incMin" class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg mb-4">
                    <ChevronUp class="w-5 h-5" />
                  </button>
                  <input 
                    type="text" 
                    v-model="selectedMinute" 
                    @blur="valMin" 
                    @focus="handleFocusSelect" 
                    @click.stop 
                    maxlength="2"
                    class="w-20 text-center text-4xl font-black bg-gray-50 border-2 border-transparent focus:border-black rounded-2xl py-6 outline-none transition-all"
                  />
                  <button type="button" @click.stop="decMin" class="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg mt-4">
                    <ChevronDown class="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div class="flex gap-4">
                <button 
                  type="button" 
                  @click.stop="setPeriod('AM')"
                  :class="['flex-1 py-5 text-lg font-black rounded-2xl transition-all', selectedPeriod === 'AM' ? 'bg-black text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100']"
                >
                  AM
                </button>
                <button 
                  type="button" 
                  @click.stop="setPeriod('PM')"
                  :class="['flex-1 py-5 text-lg font-black rounded-2xl transition-all', selectedPeriod === 'PM' ? 'bg-black text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100']"
                >
                  PM
                </button>
              </div>
            </div>
          </div>
          
          <div class="px-12 pb-12 flex justify-between items-center gap-6 pt-8 border-t border-gray-50">
            <button 
              type="button" 
              @click.stop="setDTNow"
              class="px-8 py-3.5 text-sm font-black border-2 border-black rounded-xl transition-all hover:bg-black hover:text-white"
            >
              Set Current Time
            </button>
            <div class="flex gap-4 flex-1">
              <button 
                type="button" 
                @click.stop="clearDTValue"
                class="flex-1 py-3.5 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-xl transition-all"
              >
                Reset
              </button>
              <button 
                type="button" 
                @click.stop="confirmDTValue"
                class="flex-1 py-3.5 text-sm font-black text-white bg-black hover:bg-gray-800 rounded-xl transition-all"
              >
                Confirm Selection
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, useId, watch } from 'vue'
import { Eye, EyeOff, ChevronLeft, ChevronRight, X, ChevronUp, ChevronDown, Calendar, Clock } from 'lucide-vue-next'

defineOptions({
  inheritAttrs: false
})


interface Props {
  modelValue?: string | number
  label: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'search' | 'number' | 'date' | 'time' | 'datetime-local' | 'textarea'
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  autocomplete?: string
  errorMessage?: string
  showError?: boolean
  position?: 'top' | 'middle' | 'bottom' | 'standalone'
  hasError?: boolean
  rows?: number
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  readonly: false,
  autocomplete: 'off',
  errorMessage: '',
  showError: true,
  position: 'standalone',
  hasError: false,
  rows: 4
})

const emit = defineEmits(['update:modelValue', 'input', 'focus', 'blur'])

const isFocused = ref(false)
const showPassword = ref(false)
const showDatePicker = ref(false)
const showTimePicker = ref(false)
const showDateTimePicker = ref(false)
const inputId = useId()
const inputRef = ref<HTMLInputElement | null>(null)
const handleFocusSelect = (e: FocusEvent) => {
  (e.target as HTMLInputElement)?.select()
}

const currentMonth = ref(new Date().getMonth())
const currentYear = ref(new Date().getFullYear())
const selectedDate = ref<Date | null>(null)
const dtSelectedDate = ref<Date | null>(null)

const selectedHour = ref('12')
const selectedMinute = ref('00')
const selectedPeriod = ref<'AM' | 'PM'>('PM')

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const computedType = computed(() => {
  if (props.type === 'password') return showPassword.value ? 'text' : 'password'
  if (props.type === 'date' || props.type === 'time' || props.type === 'datetime-local') return 'text'
  return props.type
})

const displayValue = computed(() => {
  if (props.type === 'date' && props.modelValue) return formatDateDisplay(new Date(props.modelValue as string))
  if (props.type === 'time' && props.modelValue) return props.modelValue
  if (props.type === 'datetime-local' && props.modelValue) {
    const parsed = parseDTString(props.modelValue as string)
    return parsed ? `${formatDateDisplay(parsed.date)} • ${parsed.hour}:${parsed.minute} ${parsed.period}` : props.modelValue
  }
  return props.modelValue
})

const yearRange = computed(() => {
  const current = new Date().getFullYear()
  return Array.from({ length: 111 }, (_, i) => current - 100 + i)
})

interface CalendarDay {
  date: number
  fullDate: Date
  isCurrentMonth: boolean
  isToday: boolean
  isSelected: boolean
}

const calendarDays = computed<CalendarDay[]>(() => {
  return generateCalendar(selectedDate.value)
})

const dtCalendarDays = computed<CalendarDay[]>(() => {
  return generateCalendar(dtSelectedDate.value)
})

function generateCalendar(compareDate: Date | null): CalendarDay[] {
  const firstDay = new Date(currentYear.value, currentMonth.value, 1)
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
  const prevLastDay = new Date(currentYear.value, currentMonth.value, 0)
  const firstDayOfWeek = firstDay.getDay()
  const days: CalendarDay[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const date = prevLastDay.getDate() - i
    const fullDate = new Date(currentYear.value, currentMonth.value - 1, date)
    fullDate.setHours(0, 0, 0, 0)
    days.push({
      date,
      fullDate,
      isCurrentMonth: false,
      isToday: fullDate.getTime() === today.getTime(),
      isSelected: compareDate ? fullDate.getTime() === compareDate.getTime() : false
    })
  }
  
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const fullDate = new Date(currentYear.value, currentMonth.value, i)
    fullDate.setHours(0, 0, 0, 0)
    days.push({
      date: i,
      fullDate,
      isCurrentMonth: true,
      isToday: fullDate.getTime() === today.getTime(),
      isSelected: compareDate ? fullDate.getTime() === compareDate.getTime() : false
    })
  }
  
  const remaining = 42 - days.length
  for (let i = 1; i <= remaining; i++) {
    const fullDate = new Date(currentYear.value, currentMonth.value + 1, i)
    fullDate.setHours(0, 0, 0, 0)
    days.push({
      date: i,
      fullDate,
      isCurrentMonth: false,
      isToday: fullDate.getTime() === today.getTime(),
      isSelected: compareDate ? fullDate.getTime() === compareDate.getTime() : false
    })
  }
  
  return days
}

const handleInput = (e: Event) => {
  const value = (e.target as HTMLInputElement).value
  emit('update:modelValue', value)
  emit('input', e)
}

const handleFocus = (e: FocusEvent) => {
  isFocused.value = true
  handleFocusSelect(e)
  emit('focus', e)
}

const handleBlur = (e: FocusEvent) => {
  isFocused.value = false
  emit('blur', e)
}

const handleInputClick = () => {
  if (props.type === 'date') showDatePicker.value = true
  else if (props.type === 'time') showTimePicker.value = true
  else if (props.type === 'datetime-local') showDateTimePicker.value = true
}

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

const selectDay = (day: CalendarDay) => {
  if (!day.isCurrentMonth) return
  selectedDate.value = day.fullDate
  emit('update:modelValue', formatDateModel(day.fullDate))
  setTimeout(() => {
    showDatePicker.value = false
  }, 150)
}

const selectDTDay = (day: CalendarDay) => {
  if (!day.isCurrentMonth) return
  dtSelectedDate.value = day.fullDate
}

const setToday = () => {
  const today = new Date()
  emit('update:modelValue', formatDateModel(today))
  showDatePicker.value = false
}

const clearDateValue = () => {
  emit('update:modelValue', '')
  selectedDate.value = null
  showDatePicker.value = false
}

const closeDatePicker = () => {
  showDatePicker.value = false
}

const incHour = () => {
  let h = parseInt(selectedHour.value)
  h = h === 12 ? 1 : h + 1
  selectedHour.value = String(h).padStart(2, '0')
}

const decHour = () => {
  let h = parseInt(selectedHour.value)
  h = h === 1 ? 12 : h - 1
  selectedHour.value = String(h).padStart(2, '0')
}

const incMin = () => {
  let m = parseInt(selectedMinute.value)
  m = (m + 1) % 60
  selectedMinute.value = String(m).padStart(2, '0')
}

const decMin = () => {
  let m = parseInt(selectedMinute.value)
  m = m === 0 ? 59 : m - 1
  selectedMinute.value = String(m).padStart(2, '0')
}

const valHour = () => {
  let h = parseInt(selectedHour.value)
  if (isNaN(h) || h < 1 || h > 12) h = 12
  selectedHour.value = String(h).padStart(2, '0')
}

const valMin = () => {
  let m = parseInt(selectedMinute.value)
  if (isNaN(m) || m < 0 || m > 59) m = 0
  selectedMinute.value = String(m).padStart(2, '0')
}

const setPeriod = (p: 'AM' | 'PM') => {
  selectedPeriod.value = p
}

const setNow = () => {
  const now = new Date()
  let h = now.getHours()
  selectedPeriod.value = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  selectedHour.value = String(h).padStart(2, '0')
  selectedMinute.value = String(now.getMinutes()).padStart(2, '0')
}

const clearTimeValue = () => {
  emit('update:modelValue', '')
  showTimePicker.value = false
}

const confirmTimeValue = () => {
  const timeStr = `${selectedHour.value}:${selectedMinute.value} ${selectedPeriod.value}`
  emit('update:modelValue', timeStr)
  showTimePicker.value = false
}

const closeTimePicker = () => {
  showTimePicker.value = false
}

const setDTNow = () => {
  const now = new Date()
  dtSelectedDate.value = now
  currentMonth.value = now.getMonth()
  currentYear.value = now.getFullYear()
  let h = now.getHours()
  selectedPeriod.value = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  selectedHour.value = String(h).padStart(2, '0')
  selectedMinute.value = String(now.getMinutes()).padStart(2, '0')
}

const clearDTValue = () => {
  emit('update:modelValue', '')
  dtSelectedDate.value = null
  showDateTimePicker.value = false
}

const confirmDTValue = () => {
  if (!dtSelectedDate.value) dtSelectedDate.value = new Date()
  const dateStr = formatDateDisplay(dtSelectedDate.value)
  const dtStr = `${dateStr}, ${selectedHour.value}:${selectedMinute.value} ${selectedPeriod.value}`
  emit('update:modelValue', dtStr)
  showDateTimePicker.value = false
}

const closeDateTimePicker = () => {
  showDateTimePicker.value = false
}

const formatDateDisplay = (date: Date): string => {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const formatDateModel = (date: Date): string => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const parseDTString = (dtStr: string) => {
  const parts = dtStr.split(',').map(p => p.trim())
  if (parts.length >= 3) {
    const datePart = `${parts[0]}, ${parts[1]}, ${parts[2]}`
    const date = new Date(datePart)
    const timePart = parts[3] || '12:00 PM'
    const match = timePart.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i)
    if (match && !isNaN(date.getTime())) {
      return {
        date,
        hour: match[1]!.padStart(2, '0'),
        minute: match[2]!,
        period: match[3]!.toUpperCase() as 'AM' | 'PM'
      }
    }
  }
  return null
}

watch(() => props.modelValue, (val) => {
  if (props.type === 'date' && val) {
    selectedDate.value = new Date(val as string)
  } else if (props.type === 'time' && val) {
    const match = (val as string).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i)
    if (match) {
      selectedHour.value = match[1]!.padStart(2, '0')
      selectedMinute.value = match[2]!
      selectedPeriod.value = match[3]!.toUpperCase() as 'AM' | 'PM'
    }
  } else if (props.type === 'datetime-local' && val) {
    const parsed = parseDTString(val as string)
    if (parsed) {
      dtSelectedDate.value = parsed.date
      selectedHour.value = parsed.hour
      selectedMinute.value = parsed.minute
      selectedPeriod.value = parsed.period
    }
  }
}, { immediate: true })

watch(showDatePicker, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
    if (props.modelValue) {
      const date = new Date(props.modelValue as string)
      currentMonth.value = date.getMonth()
      currentYear.value = date.getFullYear()
    }
  } else {
    document.body.style.overflow = ''
  }
})

watch(showTimePicker, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

watch(showDateTimePicker, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})
</script>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.2s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.15s ease-in;
}

.slide-fade-enter-from {
  transform: translateY(-4px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateY(-2px);
  opacity: 0;
}

.picker-fade-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.picker-fade-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 1, 1);
}

.picker-fade-enter-from {
  opacity: 0;
}

.picker-fade-enter-from > div {
  transform: scale(0.95) translateY(20px);
}

.picker-fade-leave-to {
  opacity: 0;
}

.picker-fade-leave-to > div {
  transform: scale(0.98) translateY(-10px);
}

input:focus,
textarea:focus,
select:focus {
  outline: none;
}

input[type="text"]::-webkit-inner-spin-button,
input[type="text"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

select {
  cursor: pointer;
}

select::-ms-expand {
  display: none;
}
</style>