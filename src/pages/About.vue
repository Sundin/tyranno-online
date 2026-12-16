<template>
  <main-layout>
    <h1>About Tyrannosatan</h1>

    <p class="lead">
      Tyrannosatan is a deadly power trio hailing from Goatenburg, Sweden. Their music is
      authentic and true metal, with influences ranging across black, speed, thrash, death, doom
      and traditional heavy metal – sprinkled with doses of Scandinavian folk music, kraut and
      psychedelic rock. All the lyrics are sung in their native Swedish mother tongue and revolve
      around ancient evil, forbidden magic, cosmic horror and the terrible creatures that roam the
      frozen realm of Svartheim.
    </p>

    <h1>Members</h1>

    <div class="members">
      <p>Isfall – Thunder Bass & Sinister Snarling</p>
      <p>Nattsvart – Guitars & Hellish Howls</p>
      <p>Pestgam – Drums of Doom &amp; Gruesome Growls</p>
    </div>

    <p class="photo">
      <img
        alt="Tyrannosatan standing outside a cemetery mausoleum"
        decoding="async"
        height="1600"
        loading="lazy"
        sizes="(max-width: 1300px) 100vw, 1150px"
        src="../assets/tyrannosatan-cemetery-band.jpg"
        srcset="../assets/tyrannosatan-cemetery-band-1200.jpg 1200w, ../assets/tyrannosatan-cemetery-band.jpg 2400w"
        width="2400"
      />
    </p>
    <p class="photo">
      <img
        alt="Tyrannosatan performing live in front of a raised-fist crowd"
        decoding="async"
        height="1139"
        loading="lazy"
        src="../assets/tyranno_live.jpg"
        width="1600"
      />
    </p>

    <section class="downloads" aria-labelledby="downloads-heading">
      <h2 id="downloads-heading">For the press</h2>
      <ul>
        <li>
          <a download href="/downloads/tyrannosatan-logo.png">Download logo</a>
          <span class="file-info">PNG, transparent, 2058 × 1354 px</span>
        </li>
        <li>
          <a download href="/downloads/tyrannosatan-band-photos.zip">Download band photos (high resolution)</a>
          <span class="file-info">ZIP with 2 photos, 6.7 MB</span>
        </li>
      </ul>
    </section>
  </main-layout>
</template>

<script>
import MainLayout from '../layouts/Main.vue';

export default {
  components: {
    MainLayout,
  },
};
</script>

<style scoped>
.lead {
  font-size: 1.15rem;
  line-height: 1.65;
}

/* Illuminated initial, as in an old manuscript. */
.lead::first-letter {
  color: var(--text-color);
  float: left;
  font-family: var(--font-display);
  font-size: 4.6em;
  line-height: 0.8;
  padding: 0.08em 0.12em 0 0;
}

.members {
  border-bottom: 1px solid var(--rule);
  max-width: 36rem;
}

.members p {
  border-top: 1px solid var(--rule);
  color: var(--bone-bright);
  font-size: 1.15rem;
  margin: 0;
  padding: 0.65rem 0;
}

.photo {
  background: #000;
  border: 3px double var(--frame);
  margin: 2.5rem 0 0;
  max-width: none;
  padding: 0.5rem;
}

.downloads ul {
  border-bottom: 1px solid var(--rule);
  list-style: none;
  margin: 0;
  max-width: 36rem;
  padding: 0;
}

.downloads li {
  border-top: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  padding: 0.65rem 0;
}

.downloads a {
  font-size: 1.15rem;
  padding: 0.2rem 0;
}

.file-info {
  color: var(--faded);
  font-style: italic;
}

.photo img {
  display: block;
  width: 100%;
}
</style>
