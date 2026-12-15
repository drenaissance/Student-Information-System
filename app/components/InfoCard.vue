<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  number: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <article class="info-card">
    <span v-if="number" class="info-number">{{ number }}</span>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </article>
</template>
