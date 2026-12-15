<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="brand" to="/" aria-label="A2O University home">
        <span class="brand-mark" aria-hidden="true">A2O<span></span></span>
        <span class="brand-name">A2O<span>UNIVERSITY</span></span>
      </RouterLink>

      <nav class="main-nav" aria-label="Main navigation">
        <RouterLink to="/" exact-active-class="is-active">Home</RouterLink>
        <RouterLink to="/students" active-class="is-active">Students</RouterLink>
        <RouterLink to="/about" active-class="is-active">About</RouterLink>
      </nav>
    </div>
  </header>
</template>
