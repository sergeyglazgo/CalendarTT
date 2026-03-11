<template>
  <div>
    <h1 class="text-3xl text-[#35344b] font-normal mb-6">Calendar</h1>
    <CalendarWidget
      ref="calendarWidget"
      @date-select="onDateSelect"
      @event-click="onEventClick"
    />
  </div>
  <Teleport to="body">
    <Transition name="modal">
      <EventModal
        v-if="isModalOpen"
        :model-value="isModalOpen"
        :is-editing="isEditing"
        :initial-form="initialForm"
        @close="closeModal"
        @save="saveEvent"
        @delete="deleteEvent"
      />
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import CalendarWidget from '@/components/calendar/CalendarWidget.vue'
import EventModal from '@/components/calendar/EventModal.vue'
import { toTimeString, toDateString } from "@/utils";
import { EventForm } from '@/types'
import { DateSelectArg, EventClickArg } from '@fullcalendar/core'

type CalendarApi = any

const calendarWidget = ref<any>(null)
const isModalOpen = ref<boolean>(false)
const isEditing = ref<boolean>(false)
const currentEventId = ref<string | null>(null)
const selectedDateInfo = ref<DateSelectArg | null>(null)

const initialForm = reactive<EventForm>({
  title: '',
  date: '',
  startTime: '',
  endTime: '',
  color: 'var(--color-event-blue)',
})

const getApi = (): CalendarApi => calendarWidget.value?.calendarApi

const onDateSelect = (info: DateSelectArg) => {
  selectedDateInfo.value = info
  isEditing.value = false
  currentEventId.value = null

  Object.assign(initialForm, {
    title: '',
    date: info.startStr?.split('T')[0] ?? '',
    startTime: toTimeString(info.startStr),
    endTime: toTimeString(info.endStr),
    color: 'var(--color-event-blue)',
  })

  isModalOpen.value = true
}

const onEventClick = (info: EventClickArg) => {
  isEditing.value = true
  currentEventId.value = info.event.id

  Object.assign(initialForm, {
    title: info.event.title,
    date: toDateString(info.event.startStr),
    startTime: toTimeString(info.event.startStr),
    endTime: toTimeString(info.event.endStr),
    color: info.event.backgroundColor || 'var(--color-event-blue)',
  })

  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  currentEventId.value = null
  selectedDateInfo.value = null
  getApi()?.unselect()
}

const saveEvent = (form: EventForm) => {
  const api = getApi()
  if (!api) return

  const buildDateTime = (date: string, time: string): string => time ? `${date}T${time}:00` : date

  if (isEditing.value) {
    const event = api.getEventById(currentEventId.value)
    event.setProp('title', form.title)
    event.setProp('backgroundColor', form.color)
    event.setProp('borderColor', form.color)
    if (form.date) {
      event.setStart(buildDateTime(form.date, form.startTime || ''))
      event.setEnd(buildDateTime(form.date, form.endTime || '') || null)
    }
  } else {
    api.addEvent({
      id: String(Date.now()),
      title: form.title,
      start: buildDateTime(form.date || selectedDateInfo.value?.startStr || '', form.startTime || ''),
      end: buildDateTime(form.date || selectedDateInfo.value?.endStr || '', form.endTime || '') || undefined,
      allDay: !form.startTime,
      backgroundColor: form.color,
      borderColor: form.color,
    })
  }

  closeModal()
}

const deleteEvent = () => {
  if (isEditing.value && currentEventId.value) {
    getApi()?.getEventById(currentEventId.value)?.remove()
  }
  closeModal()
}
</script>
