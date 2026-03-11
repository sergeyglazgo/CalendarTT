<template>
  <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
    <div class="flex items-center">
      <Search class="w-5 h-5 mr-3 text-gray-400" />
      <input
        type="text"
        placeholder="Search transactions, invoices or help"
        class="outline-none text-sm w-80 placeholder-[#4D4F5C]"
      />
    </div>

    <div class="flex items-center space-x-6 text-gray-400">
      <button class="hover:text-gray-600 cursor-pointer">
        <Globe class="w-5 h-5" />
      </button>
      <button class="hover:text-gray-600 cursor-pointer">
        <MessageCircle class="w-5 h-5" />
      </button>
      <button class="hover:text-gray-600 relative cursor-pointer">
        <Bell class="w-5 h-5" />
      </button>

      <div class="flex items-center space-x-3 border-l border-gray-200 pl-5">
        <span class="text-sm text-[#4D4F5C]">John Doe</span>
        <ChevronDown class="w-5 h-5" />
        <div class="w-9 h-9 bg-gray-300 rounded-full overflow-hidden">
          <img src="https://i.pravatar.cc/150?img=11" alt="Avatar" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import {
  Search,
  Globe,
  MessageCircle,
  Bell,
  ChevronDown,
} from 'lucide-vue-next'
</script>