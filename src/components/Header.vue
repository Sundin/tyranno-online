<template>
  <header class="header">
    <v-link class="brand" href="/" aria-label="Tyrannosatan home">
      <img alt="Tyrannosatan" class="logo" src="../assets/logo.png">
    </v-link>
    <nav class="navbar" aria-label="Main navigation">
      <v-link href="/discography" :class="{ active: inDiscography }"><span class="numeral" aria-hidden="true">I</span>Releases</v-link>
      <v-link href="/tour"><span class="numeral" aria-hidden="true">II</span>Rituals</v-link>
      <v-link href="/merch"><span class="numeral" aria-hidden="true">III</span>Merch</v-link>
      <v-link href="/about"><span class="numeral" aria-hidden="true">IV</span>About</v-link>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import VLink from './VLink.vue';

const route = useRoute();
const inDiscography = computed(() => route.path.startsWith('/discography'));
</script>

<style scoped>
.header {
  align-items: center;
  border-bottom: 1px solid var(--rule);
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  justify-content: space-between;
  padding: 1rem 0;
}

.brand {
  display: block;
  line-height: 0;
}

.logo {
  display: block;
  filter: drop-shadow(0 0 1.25rem rgba(196, 34, 26, 0.3));
  width: clamp(130px, 16vw, 190px);
}

.navbar {
  display: flex;
  flex-wrap: wrap;
  font-family: var(--font-caps);
  font-size: 1.3rem;
  gap: 0 2rem;
}

.navbar :deep(a) {
  border-bottom: 1px solid transparent;
  color: var(--bone);
  padding: 0.55rem 0;
  text-decoration: none;
  transition: color 150ms ease-out, border-color 150ms ease-out;
}

.navbar :deep(a:hover) { color: var(--bone-bright); }

.navbar :deep(a.active) {
  border-bottom-color: var(--text-color);
  color: var(--bone-bright);
}

.numeral {
  color: var(--text-color);
  margin-right: 0.4em;
}

@media screen and (max-width: 620px) {
  .header { flex-direction: column; align-items: flex-start; }

  .navbar {
    flex-wrap: nowrap;
    font-size: 0.95rem;
    gap: 0 0.75rem;
    justify-content: space-between;
    width: 100%;
  }

  .numeral { margin-right: 0.2em; }
}
</style>
