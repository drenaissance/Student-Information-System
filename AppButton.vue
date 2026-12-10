<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: '#176b63',
  },
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['click'])
</script>

<template>
  <button
    class="app-button"
    :type="type"
    :disabled="disabled"
    :style="{ '--button-color': color }"
    @click="$emit('click', $event)"
  >
    {{ label }}
    <span aria-hidden="true">↗</span>
  </button>
</template>
