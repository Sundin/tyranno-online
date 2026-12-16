<template>
  <main-layout>
    <header class="page-intro">
      <h1>Discography</h1>
      <p class="section-kicker">Recorded rituals · 2017–2025</p>
    </header>

    <div class="release-grid">
      <router-link
        v-for="release in releases"
        :key="release.slug"
        class="release-card"
        :to="`/discography/${release.slug}`"
      >
        <span class="cover-frame">
          <img
            :alt="`${release.title} cover`"
            decoding="async"
            :height="release.coverHeight"
            loading="lazy"
            :src="release.cover"
            :width="release.coverWidth"
          />
        </span>
        <span class="release-meta">{{ release.year }} · {{ release.kind }}</span>
        <span class="release-title">{{ release.title }}</span>
        <span class="release-summary">{{ release.summary }}</span>
      </router-link>
    </div>
  </main-layout>
</template>

<script setup>
import MainLayout from '../layouts/Main.vue';
import { releases } from './releases';
</script>

<style scoped>
.page-intro { margin: 0 0 2.5rem; }

.page-intro .section-kicker { margin-bottom: 0; }

.release-grid {
  display: grid;
  gap: 3rem 2.5rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
}

.release-card {
  color: var(--bone);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  text-decoration: none;
}

.cover-frame {
  background: #000;
  border: 3px double var(--frame);
  display: block;
  margin-bottom: 0.85rem;
  overflow: hidden;
  padding: 0.4rem;
}

.cover-frame img {
  aspect-ratio: 1;
  display: block;
  object-fit: cover;
  transition: filter 200ms ease-out, transform 200ms ease-out;
  width: 100%;
}

.release-card:hover .cover-frame img,
.release-card:focus-visible .cover-frame img {
  filter: contrast(1.08) saturate(1.1);
  transform: scale(1.02);
}

.release-meta {
  color: #9a8f88;
  font-family: var(--font-caps);
  font-size: 0.85rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.release-title {
  color: var(--text-color);
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.4vw, 2.4rem);
  line-height: 1;
}

.release-card:hover .release-title { color: var(--link-color); }

.release-summary {
  color: var(--bone);
  font-style: italic;
  line-height: 1.5;
}
</style>
