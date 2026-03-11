<template>
  <div class="flex h-screen bg-[#F0F0F7] font-sans text-gray-600">
    <AppSidebar />

    <div class="flex-1 flex flex-col overflow-hidden">
      <TopNav />

      <main class="flex-1 overflow-auto p-8">
        <Calendar />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import TopNav from "@/components/TopNav.vue";
import Calendar from "@/views/Calendar.vue";
</script>