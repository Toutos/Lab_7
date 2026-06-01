<script setup>
import { computed } from 'vue';
import newsData from '@/../NarfuNewsData.json';
import FeaturedNews from '@/components/news/FeaturedNews.vue';
import NewsCard from '@/components/news/NewsCard.vue';

const allNews = newsData.news;

const primaryNews = computed(() => allNews[0]);
const secondaryNews = computed(() => allNews.slice(1));
</script>

<template>
  <section class="news-section">
    <div class="content-wrapper">
      <h1 class="text-h5 font-weight-bold mb-6">Последние новости</h1>

      <FeaturedNews
        v-if="primaryNews"
        :title="primaryNews.title"
        :description="primaryNews.description"
        :date="primaryNews.createdAt"
      />
    </div>

    <div class="mt-10 small-news-wrapper">
      <v-row>
        <v-col
          v-for="item in secondaryNews"
          :key="item.id"
          cols="12"
          sm="6"
          md="3"
        >
          <NewsCard :title="item.title" :date="item.createdAt" />
        </v-col>
      </v-row>
    </div>
  </section>
</template>

<style scoped>
.news-section {
  padding-top: 24px;
}

.content-wrapper {
  margin-left: 16%;
}

.small-news-wrapper {
  margin-left: 16%;
}
</style>
