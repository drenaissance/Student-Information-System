<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  studentId: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  year: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  accent: {
    type: String,
    default: '#dcebe3',
  },
})

const initials = computed(() =>
  props.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase(),
)
</script>

<template>
  <article class="student-card">
    <div class="student-card-top">
      <div class="student-avatar" :style="{ backgroundColor: accent }" aria-hidden="true">
        {{ initials }}
      </div>
      <span class="student-year">{{ year }}</span>
    </div>
    <div class="student-card-body">
      <p class="student-id">STUDENT {{ studentId }}</p>
      <h3>{{ name }}</h3>
      <p class="student-course">{{ course }}</p>
      <a class="student-email" :href="`mailto:${email}`">{{ email }}</a>
    </div>
  </article>
</template>
