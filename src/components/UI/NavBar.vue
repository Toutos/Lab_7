<script setup>
import { computed } from 'vue';

const isOpen = defineModel({ type: Boolean, required: true });

const user = {
  surname: 'Петров',
  name: 'Алексей',
  middleName: 'Дмитриевич',
};

const userInitials = computed(() => {
  return `${user.surname} ${user.name[0]}.${user.middleName[0]}.`;
});

const toggleDrawer = () => {
  isOpen.value = !isOpen.value;
};
</script>

<template>
  <v-app-bar color="primary" density="compact" elevation="2">
    <v-app-bar-nav-icon @click="toggleDrawer" />

    <v-toolbar-title class="d-flex align-center">
      <v-icon start icon="mdi-newspaper-variant" />
      <span>Новостной портал</span>
    </v-toolbar-title>

    <v-spacer />

    <v-text-field
      prepend-inner-icon="mdi-magnify"
      placeholder="Поиск по заголовкам..."
      density="compact"
      hide-details
      single-line
      variant="outlined"
      class="mx-4"
      style="max-width: 320px"
    />

    <v-btn variant="text" append-icon="mdi-chevron-down">
      {{ userInitials }}
    </v-btn>
  </v-app-bar>
</template>
