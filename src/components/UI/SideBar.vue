<script setup>
const drawerState = defineModel({ type: Boolean, required: true });

const navLinks = [
  {
    title: 'Последние новости',
    icon: 'mdi-clock-outline',
    route: '/',
  },
  {
    title: 'Самые просматриваемые',
    icon: 'mdi-fire',
    route: '/popular',
  },
];
</script>

<template>
  <v-navigation-drawer v-model="drawerState" width="280">
    <v-list nav density="compact" class="pt-2">
      <v-list-item
        v-for="link in navLinks"
        :key="link.route"
        :title="link.title"
        :prepend-icon="link.icon"
        :to="link.route"
        active-class="text-primary"
        rounded="lg"
        class="mb-1"
      />
    </v-list>
  </v-navigation-drawer>
</template>
