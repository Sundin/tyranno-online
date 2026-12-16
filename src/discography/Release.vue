<template>
  <main-layout>
    <article v-if="release" class="release">
      <router-link class="back-link" to="/discography">← All releases</router-link>

      <div class="release-layout">
        <aside class="release-aside">
          <div class="cover-frame">
            <img
              :alt="`${release.title} cover`"
              class="cover"
              decoding="async"
              :height="release.coverHeight"
              :src="release.cover"
              :width="release.coverWidth"
            />
          </div>

          <dl class="facts">
            <div><dt>Released</dt><dd>{{ release.date }}</dd></div>
            <div><dt>Label</dt><dd>{{ release.label }}</dd></div>
            <div v-if="release.catalog"><dt>Catalog</dt><dd>{{ release.catalog }}</dd></div>
            <div><dt>Format</dt><dd>{{ release.formats }}</dd></div>
            <div v-if="release.edition"><dt>Edition</dt><dd>{{ release.edition }}</dd></div>
            <div><dt>Running time</dt><dd>{{ release.duration }}</dd></div>
          </dl>

          <nav v-if="release.links.length" class="release-links" aria-label="Release links">
            <a
              v-for="(link, index) in release.links"
              :key="link.url"
              :class="{ button: index === 0 }"
              :href="link.url"
              rel="noopener"
              target="_blank"
            >{{ link.label }}<template v-if="index > 0"> →</template></a>
          </nav>
        </aside>

        <div class="release-main">
          <header class="release-header">
            <p class="section-kicker">{{ release.detailKicker }}</p>
            <h1>{{ release.title }}</h1>
          </header>

          <p class="description">{{ release.description }}</p>

          <section>
            <h2>Tracklist</h2>
            <ol class="tracklist">
              <li v-for="track in release.tracks" :key="track.title">
                <span class="track-name">
                  <span class="track-title">{{ track.title }}<span class="leader" aria-hidden="true"></span></span>
                  <small v-if="track.translation">{{ track.translation }}</small>
                </span>
                <time>{{ track.duration }}</time>
              </li>
            </ol>
          </section>

          <div class="credits-grid">
            <section>
              <h2>Lineup</h2>
              <ul>
                <li v-for="member in release.lineup" :key="member">{{ member }}</li>
              </ul>
            </section>
            <section>
              <h2>Credits</h2>
              <ul>
                <li v-for="credit in release.credits" :key="credit">{{ credit }}</li>
              </ul>
            </section>
          </div>

          <section v-if="release.reviews" class="reviews">
            <h2>What do the fans have to say?</h2>
            <blockquote v-for="review in release.reviews" :key="review.quote">
              “{{ review.quote }}”
              <cite>
                <a v-if="review.url" :href="review.url" rel="noopener" target="_blank">{{ review.cite }}</a>
                <template v-else>{{ review.cite }}</template>
              </cite>
            </blockquote>
          </section>

          <footer class="sources">
            <strong>Release sources:</strong>
            <a
              v-for="source in release.sources"
              :key="source.url"
              :href="source.url"
              rel="noopener"
              target="_blank"
            >{{ source.label }}</a>
          </footer>
        </div>
      </div>
    </article>

    <section v-else class="missing-release">
      <h1>Release not found</h1>
      <p><router-link to="/discography">Return to the discography.</router-link></p>
    </section>
  </main-layout>
</template>

<script setup>
import { computed } from 'vue';
import MainLayout from '../layouts/Main.vue';
import { releaseBySlug } from './releases';

const props = defineProps({
  slug: { type: String, required: true },
});

const release = computed(() => releaseBySlug(props.slug));
</script>

<style scoped>
.back-link {
  display: inline-block;
  margin: -0.5rem 0 1.5rem;
  padding: 0.4rem 0;
}

.release-layout {
  align-items: start;
  display: grid;
  gap: 2.5rem 3.5rem;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
}

.release-aside {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  position: sticky;
  top: 1.5rem;
}

.cover-frame {
  background: #000;
  border: 3px double var(--frame);
  padding: 0.5rem;
}

.cover {
  aspect-ratio: 1;
  display: block;
  object-fit: cover;
  width: 100%;
}

.facts { margin: 0; }

.facts div {
  border-top: 1px solid var(--rule);
  display: grid;
  gap: 1rem;
  grid-template-columns: 8.5rem minmax(0, 1fr);
  padding: 0.55rem 0;
}

.facts div:last-child { border-bottom: 1px solid var(--rule); }

.facts dt {
  color: var(--faded);
  font-family: var(--font-caps);
  letter-spacing: 0.08em;
}

.facts dd { margin: 0; }

.release-links {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.release-links a:not(.button) { padding: 0.4rem 0; }

.release-header .section-kicker { margin-bottom: 0.75rem; }

.description {
  font-size: 1.15rem;
  font-style: italic;
  margin: 0 0 1rem;
}

.tracklist {
  border-bottom: 1px solid var(--rule);
  counter-reset: track;
  list-style: none;
  margin: 0;
  padding: 0;
}

.tracklist li {
  align-items: baseline;
  border-top: 1px solid var(--rule);
  counter-increment: track;
  display: grid;
  gap: 0.75rem;
  grid-template-columns: 2.75rem minmax(0, 1fr) auto;
  padding: 0.6rem 0;
}

.tracklist li::before {
  color: var(--text-color);
  content: counter(track, upper-roman);
  font-family: var(--font-caps);
}

.track-name {
  display: flex;
  flex-direction: column;
}

.track-title {
  align-items: baseline;
  color: var(--bone-bright);
  display: flex;
  font-size: 1.15rem;
  gap: 0.6rem;
}

.leader {
  border-bottom: 1px dotted rgba(217, 204, 176, 0.3);
  flex: 1;
  min-width: 1rem;
}

.tracklist small {
  color: var(--faded);
  font-size: 0.95rem;
  font-style: italic;
}

.tracklist time { font-variant-numeric: oldstyle-nums tabular-nums; }

.credits-grid {
  display: grid;
  gap: 0 2rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.credits-grid ul {
  list-style: none;
  padding: 0;
}

blockquote {
  border-top: 1px solid var(--rule);
  font-size: 1.1rem;
  font-style: italic;
  line-height: 1.55;
  margin: 0;
  padding: 1.1rem 0;
}

cite {
  color: var(--faded);
  display: block;
  font-family: var(--font-caps);
  font-size: 0.9rem;
  font-style: normal;
  margin-top: 0.4rem;
}

.sources {
  border-top: 1px solid var(--rule);
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1rem;
  margin-top: 2.5rem;
  padding-top: 1rem;
}

.sources strong {
  color: var(--faded);
  font-family: var(--font-caps);
  font-weight: 400;
  width: 100%;
}

@media screen and (max-width: 760px) {
  .release-layout,
  .credits-grid { grid-template-columns: 1fr; }

  .release-aside { position: static; }
}
</style>
