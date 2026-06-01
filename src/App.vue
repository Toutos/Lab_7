<template>
  <v-app>
    <NavBar v-model="isSidebarOpen" />
    <SideBar v-model="isSidebarOpen" />

    <v-main>
      <v-container class="pt-16">
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, watch } from 'vue';
import { RouterView } from 'vue-router';
import NavBar from '@/components/UI/NavBar.vue';
import SideBar from '@/components/UI/SideBar.vue';

const SIDEBAR_STATE_KEY = 'sidebar-open';

function getInitialSidebarState() {
  const savedState = localStorage.getItem(SIDEBAR_STATE_KEY);
  if (savedState === null) {
    return true;
  }
  return savedState === 'true';
}

const isSidebarOpen = ref(getInitialSidebarState());

watch(isSidebarOpen, (value) => {
  localStorage.setItem(SIDEBAR_STATE_KEY, String(value));
});
</script>
