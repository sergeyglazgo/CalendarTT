<template>
  <div
    class="fixed inset-0 flex items-center justify-center z-50"
    style="background-color: rgba(0, 0, 0, 0.45);"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-lg p-6 w-105 shadow-xl">
      <h3 class="text-lg font-bold mb-4 text-gray-800">
        {{ isEditing ? 'Edit Event' : 'Add Event' }}
      </h3>

      <!-- Title -->
      <label class="block mb-1 text-sm text-gray-600">
        Event Name <span class="text-gray-400">(max 30)</span>
      </label>
      <input
        v-model="form.title"
        maxlength="30"
        type="text"
        placeholder="e.g. Meeting"
        class="w-full border rounded p-2 mb-4 outline-none focus:border-blue-500 text-sm"
      />

      <!-- Date -->
      <label class="block mb-1 text-sm text-gray-600">Date</label>
      <input
        v-model="form.date"
        type="date"
        class="w-full border rounded p-2 mb-4 outline-none focus:border-blue-500 text-sm"
      />

      <!-- Start / End time -->
      <div class="flex gap-3 mb-4">
        <div class="flex-1">
          <label class="block mb-1 text-sm text-gray-600">Start time</label>
          <input
            v-model="form.startTime"
            type="time"
            class="w-full border rounded p-2 outline-none focus:border-blue-500 text-sm"
          />
        </div>
        <div class="flex-1">
          <label class="block mb-1 text-sm text-gray-600">End time</label>
          <input
            v-model="form.endTime"
            type="time"
            class="w-full border rounded p-2 outline-none focus:border-blue-500 text-sm"
          />
        </div>
      </div>

      <!-- Color -->
      <label class="block mb-2 text-sm text-gray-600">Color</label>
      <div class="flex space-x-2 mb-6">
        <button
          v-for="color in colors"
          :key="color"
          @click="form.color = color"
          class="w-6 h-6 rounded-full cursor-pointer transition-transform hover:scale-110"
          :class="form.color === color ? 'ring-2 ring-offset-1 ring-gray-400' : ''"
          :style="{ backgroundColor: color }"
        />
      </div>

      <!-- Actions -->
      <div class="flex justify-between">
        <div>
          <button
            v-if="isEditing"
            @click="$emit('delete')"
            class="px-4 py-2 text-red-500 hover:bg-red-50 rounded text-sm"
          >
            Delete
          </button>
        </div>
        <div class="space-x-2">
          <button
            @click="$emit('close')"
            class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded text-sm cursor-pointer"
          >
            Cancel
          </button>
          <button
            @click="handleSave"
            class="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded text-sm shadow-sm cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { EventForm } from '@/types'

export const defaultForm: EventForm = {
  title: '',
  date: '',
  startTime: '',
  endTime: '',
  color: 'var(--color-event-blue)',
}
</script>

<script setup lang="ts">
import { reactive, watch } from 'vue'

const props = defineProps<{
  modelValue: boolean
  isEditing: boolean
  initialForm?: EventForm
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'close': []
  'save': [form: EventForm]
  'delete': []
}>()

const colors = [
  'var(--color-event-blue)',
  'var(--color-event-green)',
  'var(--color-event-amber)',
  'var(--color-event-red)',
  'var(--color-event-purple)',
]

const form = reactive<EventForm>({ ...defaultForm })

watch(
  () => [props.modelValue, props.initialForm],
  ([open]) => {
    if (open) {
      Object.assign(form, defaultForm, props.initialForm)
    }
  },
  { immediate: true, deep: true },
)

const handleSave = (): void => {
  if (!form.title.trim()) return
  emit('save', { ...form })
}
</script>

<style>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
