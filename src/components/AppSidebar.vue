<template>
  <aside class="w-65 bg-[#43425D] text-white flex flex-col shrink-0">
    <div class="h-16 flex items-center px-8 font-bold text-white tracking-[0.3em] text-sm bg-[#3c3b52]">
      IMPEKABLE
    </div>

    <nav class="flex-1 overflow-y-auto py-4">
      <ul class="space-y-1">
        <li v-for="item in menuItems" :key="item.name">
          <a
            href="#"
            class="flex items-center px-8 py-4 hover:bg-[#3f3e58] transition-colors"
            :class="item.active ? 'bg-[#3c3b52] text-white border-l-4 border-[#A3A0FB] pl-7' : ''"
          >
            <component
              :is="item.icon"
              class="mr-4 w-5 h-5"
              :class="item.active ? 'text-[#A3A0FB]' : 'text-white'"
            />
            <span class="text-sm">{{ item.name }}</span>
          </a>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import {
  Home,
  LayoutDashboard,
  Inbox,
  ShoppingBag,
  FileText,
  Users,
  MessageSquare,
  CalendarDays,
  HelpCircle,
  Settings,
} from 'lucide-vue-next'

const menuItems = [
  { name: 'Home', icon: Home, active: false },
  { name: 'Dashboard', icon: LayoutDashboard, active: false },
  { name: 'Inbox', icon: Inbox, active: false },
  { name: 'Products', icon: ShoppingBag, active: false },
  { name: 'Invoices', icon: FileText, active: false },
  { name: 'Customers', icon: Users, active: false },
  { name: 'Chat Room', icon: MessageSquare, active: false },
  { name: 'Calendar', icon: CalendarDays, active: true },
  { name: 'Help Center', icon: HelpCircle, active: false },
  { name: 'Settings', icon: Settings, active: false }
]
</script>