<script setup>
import { computed } from 'vue';
import { formatDate } from '@/utils/formatDate.js';

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
});

const displayDate = computed(() => formatDate(props.date));
</script>

<template>
  <v-row class="featured-wrapper">
    <v-col cols="12" md="5">
      <div class="featured-image"></div>
    </v-col>

    <v-col cols="12" md="7" class="d-flex flex-column justify-center">
      <p class="text-body-2 text-grey mb-2">{{ displayDate }}</p>
      <h2 class="text-h6 font-weight-bold mb-3">{{ title }}</h2>
      <p class="text-body-2 text-grey-darken-1 mb-4">{{ description }}</p>
      <div>
        <v-btn color="primary" size="small">Читать далее</v-btn>
      </div>
    </v-col>
  </v-row>
</template>

<style scoped>
.featured-image {
  background-color: #e0e0e0;
  height: 180px;
  width: 100%;
}
</style>
