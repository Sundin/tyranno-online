<template>
  <li class="gig-entry" :class="{ cancelled: item.cancelled }">
    <time :datetime="item.date">{{ item.date }}</time>
    <span class="gig-place">
      <template v-if="item.link"><a :href="item.link">{{ item.venue }},</a> {{ item.location }}</template>
      <template v-else><span class="location">{{ item.location }}</span></template>
      <span v-if="item.comment" class="comment"> · {{ item.comment }}</span>
      <template v-if="showTickets"> · <a :href="item.tickets">Tickets</a></template>
    </span>
  </li>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  item: { type: Object, required: true },
  pastgig: Boolean,
});

const showTickets = computed(() => !props.pastgig && props.item.tickets);
</script>

<style scoped>
.gig-entry {
  border-top: 1px solid var(--rule);
  display: grid;
  gap: 0.25rem 1.5rem;
  grid-template-columns: 7.5rem minmax(0, 1fr);
  padding: 0.75rem 0;
}

time {
  color: var(--link-color);
  font-variant-numeric: oldstyle-nums tabular-nums;
}

.location { color: var(--bone-bright); }

.comment {
  color: var(--faded);
  font-style: italic;
}

.cancelled .gig-place { text-decoration: line-through; }

@media screen and (max-width: 480px) {
  .gig-entry { grid-template-columns: 1fr; }
}
</style>
