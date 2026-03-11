<template>
  <div class="bg-white shadow-sm">
    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-medium">Calendar View</h2>
      </div>

      <div class="flex items-center justify-between gap-4">
        <div class="flex border border-gray-200 rounded overflow-hidden shadow-sm">
          <button
            @click="calendarApi?.today()"
            class="px-4 py-1.5 text-sm text-blue-500 hover:bg-gray-50 bg-white cursor-pointer"
          >
            Today
          </button>
          <button
            @click="calendarApi?.prev()"
            class="px-4 py-1.5 text-sm text-gray-600 border-l border-gray-200 hover:bg-gray-50 bg-white cursor-pointer"
          >
            Back
          </button>
          <button
            @click="calendarApi?.next()"
            class="px-4 py-1.5 text-sm text-gray-600 border-l border-gray-200 hover:bg-gray-50 bg-white cursor-pointer"
          >
            Next
          </button>
        </div>

        <h3 class="text-lg font-medium">
          {{ currentTitle }}
        </h3>

        <div class="fex border w-fit border-gray-200 rounded overflow-hidden shadow-sm">
          <button
            v-for="v in views"
            :key="v.value"
            @click="changeView(v.value)"
            class="px-3 py-1.5 text-sm hover:bg-gray-50 bg-white border-r border-gray-200 last:border-r-0 cursor-pointer"
            :class="currentView === v.value ? 'text-blue-500' : 'text-gray-600'"
          >
            {{ v.label }}
          </button>
        </div>
      </div>
    </div>

    <div class="p-6 pt-0">
      <FullCalendar ref="fullCalendar" :options="calendarOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import listPlugin from '@fullcalendar/list'
import { CalendarOptions } from '@/types'
import { DateSelectArg, EventClickArg } from '@fullcalendar/core'

type CalendarApi = any

const emit = defineEmits<{
  'date-select': [info: DateSelectArg]
  'event-click': [info: EventClickArg]
}>()

const fullCalendar = ref<any>(null)
const calendarApi = ref<CalendarApi | null>(null)
const currentTitle = ref<string>('')
const currentView = ref<string>('dayGridMonth')

const views = [
  { value: 'dayGridMonth', label: 'Month' },
  { value: 'timeGridWeek', label: 'Week' },
  { value: 'timeGridDay', label: 'Day' },
  { value: 'listWeek', label: 'Agenda'},
]

const calendarOptions = reactive<CalendarOptions>({
  plugins: [
    dayGridPlugin,
    timeGridPlugin,
    interactionPlugin,
    listPlugin,
  ],
  initialView: 'dayGridMonth',
  headerToolbar: false,
  editable: true,
  selectable: true,
  dayMaxEvents: true,
  eventDisplay: 'block',
  displayEventTime: false,
  events: [],
  datesSet: (arg) => {
    currentTitle.value = arg.view.title
  },
  select: (info) => {
    emit('date-select', info)
  },
  eventClick: (info) => {
    emit('event-click', info)
  },
})

onMounted(() => {
  calendarApi.value = fullCalendar.value.getApi()
  currentTitle.value = calendarApi.value.view.title
})

const changeView = (viewName: string): void => {
  calendarApi.value.changeView(viewName)
  currentView.value = viewName
}

defineExpose({ calendarApi })
</script>

<style>
.fc-theme-standard td,
.fc-theme-standard th {
  border-color: var(--color-calendar-border);
}

.fc-theme-standard .fc-scrollgrid {
  border: 1px solid var(--color-calendar-border);
}

.fc-col-header-cell {
  background: #F5F6FA;
  border: none !important;
  border-bottom: 1px solid var(--color-calendar-border) !important;
}

.fc-col-header-cell-cushion {
  color: #9ca3af;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  padding: 12px 0 !important;
}

.fc-daygrid-day-number {
  color: #43425D;
  font-size: 0.875rem;
  padding: 8px 12px !important;
}

.fc-day-today {
  background: #F5F6FA !important;
}

.fc-event {
  border: none;
  border-radius: 4px;
  padding: 2px 4px 4px 8px;
  margin: 1px 2px !important;
  font-size: 0.85rem;
}
</style>
