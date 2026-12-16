<template>
  <footer class="site-footer">
    <span class="mark">Tyrannosatan</span>
    <nav aria-label="Elsewhere" class="elsewhere">
      <a href="https://tyrannosatan.bandcamp.com/" rel="noopener" target="_blank">Bandcamp</a>
      <a href="https://www.instagram.com/tyrannosatan666/" rel="noopener" target="_blank">Instagram</a>
      <a href="https://www.facebook.com/share/154PxRUtijz/" rel="noopener" target="_blank">Facebook</a>
      <a
        href="https://www.jawbreaker.se/?s=tyrannosatan&amp;post_type=product"
        rel="noopener"
        target="_blank"
      >Jawbreaker Records</a>
    </nav>
  </footer>
</template>

<style scoped>
.site-footer {
  align-items: center;
  border-top: 3px double var(--frame);
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  justify-content: space-between;
  padding-top: 1.25rem;
}

.mark {
  color: var(--text-color);
  font-family: var(--font-display);
  font-size: 1.9rem;
}

.elsewhere {
  display: flex;
  flex-wrap: wrap;
  font-family: var(--font-caps);
  gap: 0 1.5rem;
}

.elsewhere a {
  display: inline-block;
  padding: 0.6rem 0;
  text-decoration: none;
}
</style>
