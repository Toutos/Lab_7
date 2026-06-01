<script setup>
import { computed } from 'vue';
import { formatDate } from '@/utils/formatDate.js';

const props = defineProps({
  title: {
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
  <div>
    <div class="news-image mb-3"></div>
    <p class="text-body-2 text-grey mb-1">{{ displayDate }}</p>
    <h3 class="text-subtitle-2 font-weight-bold">{{ title }}</h3>
  </div>
</template>

<style scoped>
.news-image {
  background-color: #e0e0e0;
  aspect-ratio: 16 / 10;
  width: 100%;
}
</style>
