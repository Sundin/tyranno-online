<template>
  <div class="bg">
    <div class="site">
      <div class="book">
        <div class="page">
          <SiteHeader />
          <main id="content">
            <slot></slot>
          </main>
          <SiteFooter />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SiteFooter from '../components/Footer.vue';
import SiteHeader from '../components/Header.vue';
</script>

<style>
:root {
  --ink: #0a0706;
  --blood: #8a0b0b;
  --text-color: #c4221a;
  --link-color: #e2483d;
  --hover-color: #ff7a5c;
  --bone: #d9ccb0;
  --bone-bright: #f1e6cc;
  --faded: #a89c86;
  --rule: rgba(217, 204, 176, 0.16);
  --frame: rgba(196, 34, 26, 0.65);
  --dark-red: #410000;
  --font-display: "UnifrakturMaguntia", "Old English Text MT", Georgia, serif;
  --font-body: "IM Fell English", Georgia, "Times New Roman", serif;
  --font-caps: "IM Fell English SC", "IM Fell English", Georgia, serif;
  --font-runes: "Noto Sans Runic", "Segoe UI Historic", sans-serif;
  color-scheme: dark;
  font-size: clamp(17px, 1.3vw, 21px);
}

* { box-sizing: border-box; }

html,
body {
  background: var(--ink);
  margin: 0;
  min-height: 100%;
}

body { overflow-x: hidden; }

.site {
  color: var(--bone);
  font-family: var(--font-body);
  min-height: 100vh;
  padding: clamp(0.5rem, 2.5vw, 2rem);
}

.bg {
  background:
    radial-gradient(ellipse at 75% 0%, rgba(120, 10, 8, 0.26), transparent 42rem),
    radial-gradient(ellipse at 0% 100%, rgba(80, 8, 6, 0.22), transparent 36rem),
    var(--ink);
  min-height: 100vh;
}

/* The page sits inside a double-ruled frame, like a bound book. */
.book {
  border: 3px double var(--frame);
  margin: 0 auto;
  max-width: 1240px;
  padding: 0.5rem;
}

.page {
  border: 1px solid var(--rule);
  min-height: calc(100vh - 5rem);
  padding: 0 clamp(1rem, 3.5vw, 2.75rem) 2rem;
}

#content { padding: clamp(1.5rem, 4vw, 2.75rem) 0 3rem; }

h1,
h2,
h3 {
  color: var(--text-color);
  font-family: var(--font-display);
  font-weight: 400;
  line-height: 1;
}

h1 {
  font-size: clamp(2.8rem, 7vw, 5rem);
  margin: 0 0 1rem;
  text-shadow: 0 0 2rem rgba(196, 34, 26, 0.35);
}

h2 {
  font-size: clamp(2rem, 4.5vw, 3rem);
  margin: 2.5rem 0 1rem;
}

h3 { font-size: clamp(1.5rem, 3vw, 2rem); }

p,
li { line-height: 1.6; }

p { max-width: 65ch; }

a {
  color: var(--link-color);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.16em;
}

a:hover,
a:focus-visible { color: var(--hover-color); }

a:focus-visible,
button:focus-visible {
  outline: 2px dashed var(--hover-color);
  outline-offset: 4px;
}

img {
  height: auto;
  max-width: 100%;
}

/* A thin red rule broken by runes. */
hr {
  border: 0;
  height: 1.5rem;
  margin: 3rem 0;
  overflow: visible;
  position: relative;
}

hr::before {
  background: linear-gradient(
    90deg,
    transparent,
    var(--frame) 20%,
    var(--frame) calc(50% - 4rem),
    transparent calc(50% - 4rem),
    transparent calc(50% + 4rem),
    var(--frame) calc(50% + 4rem),
    var(--frame) 80%,
    transparent
  );
  content: "";
  height: 1px;
  left: 0;
  position: absolute;
  right: 0;
  top: 50%;
}

hr::after {
  color: var(--text-color);
  content: "ᛟ ᛏ ᛟ";
  font-family: var(--font-runes);
  left: 50%;
  letter-spacing: 0.5em;
  line-height: 1.5rem;
  padding: 0 0.5rem 0 1rem;
  position: absolute;
  top: 0;
  transform: translateX(-50%);
}

.section-kicker {
  color: #9a8f88;
  font-family: var(--font-caps);
  font-size: 0.85rem;
  letter-spacing: 0.2em;
  margin: 0 0 2rem;
  text-transform: uppercase;
}

/* Primary call to action: a blood-red plate with a ruled outline. */
.button,
button {
  background: var(--blood);
  border: 1px solid var(--text-color);
  border-radius: 0;
  color: var(--bone-bright);
  cursor: pointer;
  display: inline-block;
  font-family: var(--font-caps);
  font-size: 1.05rem;
  letter-spacing: 0.06em;
  outline: 1px solid rgba(196, 34, 26, 0.4);
  outline-offset: 4px;
  padding: 0.7rem 1.3rem;
  text-decoration: none;
  transition: background 150ms ease-out;
}

.button:hover,
button:hover {
  background: #a3120f;
  color: var(--bone-bright);
}

.button:focus-visible,
button:focus-visible { outline: 2px dashed var(--hover-color); }

span.title { font-style: italic; }

@media screen and (max-width: 480px) {
  .page { padding-inline: 0.75rem; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; }
}
</style>
