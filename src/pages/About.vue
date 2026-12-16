<template>
  <main-layout>
    <h1>About Tyrannosatan</h1>

    <p class="lead">
      Tyrannosatan is a deadly power trio hailing from Goatenburg, Sweden. Their music is
      authentic and true metal, with influences ranging across black, speed, thrash, death, doom
      and traditional heavy metal – sprinkled with doses of Scandinavian folk music, kraut and
      psychadelic rock. All the lyrics are sung in their native Swedish mother tongue and revolve
      around ancient evil, forbidden magic, cosmic horror and war.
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
        height="3264"
        loading="lazy"
        src="../assets/tyrannosatan-cemetery-band.jpg"
        width="4896"
      />
    </p>
    <p class="photo">
      <img
        alt="Tyrannosatan performing live in front of a raised-fist crowd"
        decoding="async"
        height="1392"
        loading="lazy"
        src="../assets/tyranno_live.png"
        width="1956"
      />
    </p>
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

.photo img {
  display: block;
  width: 100%;
}
</style>
