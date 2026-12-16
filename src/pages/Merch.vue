<template>
  <main-layout>
    <h1>Merch</h1>
    <p class="section-kicker">Selected artifacts from Jawbreaker Records.</p>

    <div class="merch-grid">
      <a
        v-for="product in products"
        :key="`${product.name}-${product.type}`"
        class="merch-card"
        :href="product.url"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Buy ${product.name} (${product.type}) at Jawbreaker Records`"
      >
        <span class="image-frame">
          <img
            :alt="`${product.name} — ${product.type}`"
            class="product-image"
            :src="product.image"
            loading="lazy"
            width="1200"
            height="1200"
          >
        </span>
        <span class="product-copy">
          <strong>{{ product.name }}</strong>
          <span>{{ product.type }}</span>
        </span>
        <span class="shop-arrow" aria-hidden="true">↗</span>
      </a>
    </div>

    <p class="store-link">
      More Tyrannosatan merchandise and current availability at
      <a
        href="https://www.jawbreaker.se/?s=tyrannosatan&amp;post_type=product"
        target="_blank"
        rel="noopener noreferrer"
      >Jawbreaker Records</a>.
    </p>
  </main-layout>
</template>

<script setup>
import MainLayout from '../layouts/Main.vue';
import { products } from '../merch/products.js';
</script>

<style scoped>
.merch-grid {
  display: grid;
  gap: 3rem 2.5rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
}

.merch-card {
  color: var(--bone);
  display: flex;
  flex-direction: column;
  min-width: 0;
  position: relative;
  text-decoration: none;
}

.image-frame {
  background: #000;
  border: 3px double var(--frame);
  display: block;
  overflow: hidden;
  padding: 0.4rem;
  transition: border-color 200ms ease-out;
}

.product-image {
  aspect-ratio: 1;
  display: block;
  object-fit: cover;
  transition: transform 200ms ease-out;
  width: 100%;
}

.merch-card:hover .image-frame,
.merch-card:focus-visible .image-frame { border-color: var(--link-color); }

.merch-card:hover .product-image,
.merch-card:focus-visible .product-image { transform: scale(1.02); }

.product-copy {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.85rem 2rem 0 0;
}

.product-copy strong {
  color: var(--bone-bright);
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.2;
}

.merch-card:hover .product-copy strong { color: var(--link-color); }

.product-copy > span {
  color: #9a8f88;
  font-family: var(--font-caps);
  font-size: 0.85rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.shop-arrow {
  bottom: 0.2rem;
  color: var(--link-color);
  font-size: 1.3rem;
  line-height: 1;
  position: absolute;
  right: 0.25rem;
}

.store-link { margin: 3rem 0 0; }
</style>
