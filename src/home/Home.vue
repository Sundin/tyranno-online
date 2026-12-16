<template>
  <main-layout>
    <h1 class="visually-hidden">Tyrannosatan</h1>
    <figure class="band-photo-frame">
      <img
        alt="Tyrannosatan posed before a cemetery monument"
        class="band-photo"
        decoding="async"
        fetchpriority="high"
        height="2700"
        sizes="(max-width: 1300px) 100vw, 1150px"
        src="../assets/tyrannosatan-cemetery-portrait.jpg"
        srcset="../assets/tyrannosatan-cemetery-portrait-900.jpg 900w, ../assets/tyrannosatan-cemetery-portrait.jpg 1800w"
        width="1800"
      />
    </figure>
  </main-layout>
</template>

<script setup>
import MainLayout from '../layouts/Main.vue';
</script>

<style scoped>
.visually-hidden {
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

.band-photo-frame {
  background: #000;
  border: 3px double var(--frame);
  margin: 0;
  padding: 0.5rem;
}

.band-photo {
  aspect-ratio: 3 / 2;
  display: block;
  filter: grayscale(0.55) contrast(1.12);
  object-fit: cover;
  object-position: center 62%;
  width: 100%;
}

@media screen and (max-width: 620px) {
  .band-photo { aspect-ratio: 4 / 5; }
}
</style>
