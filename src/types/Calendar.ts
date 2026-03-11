import {
  CalendarOptions as FullCalendarOptions,
  DatesSetArg,
  DateSelectArg,
  EventClickArg,
  EventInput
} from '@fullcalendar/core'

export interface CalendarOptions extends Omit<FullCalendarOptions, 'events'> {
  events: EventInput[]
  datesSet: (arg: DatesSetArg) => void
  select: (info: DateSelectArg) => void
  eventClick: (info: EventClickArg) => void
}

export interface EventForm {
  title: string
  date: string
  startTime: string
  endTime: string
  color: string
}