<script setup>
import { useRouter } from 'vue-router'
import AppButton from '../components/AppButton.vue'
import InfoCard from '../components/InfoCard.vue'

const router = useRouter()

function visitStudents() {
  router.push('/students')
}
</script>

<template>
  <div>
    <section class="hero section-wrap">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> YOUR CAMPUS, IN A NEW LIGHT</p>
        <h1>Meet your<br /><span>next orbit.</span></h1>
        <p class="hero-description">
          A bright, connected community for bold ideas and the people bringing them to life.
          Find your people and make your mark.
        </p>
        <div class="hero-actions">
          <AppButton label="Explore the network" color="#145bff" @click="visitStudents" />
          <span class="hero-note">STUDENT NETWORK · EST. 2026</span>
        </div>
      </div>

      <div class="hero-art" aria-label="A2O neon-blue network illustration" role="img">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <div class="orbit-core">
          <span class="core-cross">A2O</span>
          <span class="core-label">N/01</span>
        </div>
        <span class="orbit-node node-one"></span>
        <span class="orbit-node node-two"></span>
        <span class="orbit-node node-three"></span>
        <span class="art-stamp">CONNECT<br />CREATE<br />GROW</span>
        <span class="art-index">SIGNAL 001 / COMMUNITY ACTIVE</span>
      </div>
    </section>

    <section class="community-section section-wrap">
      <div class="section-heading">
        <div>
          <p class="eyebrow">A NETWORK BUILT BY YOU</p>
          <h2>Find your frequency.<br /><span>Make it your own.</span></h2>
        </div>
        <p class="section-intro">
          The best campus moments happen when different perspectives meet. Plug into a community
          that makes room for your ideas.
        </p>
      </div>

      <div class="info-grid">
        <InfoCard
          number="01"
          title="Find your people"
          description="Make connections with classmates who bring fresh perspectives and big energy."
        />
        <InfoCard
          number="02"
          title="Make something real"
          description="Turn curiosity into projects, new experiences, and positive change."
        />
        <InfoCard
          number="03"
          title="Keep evolving"
          description="Celebrate each milestone as you shape the person you want to become."
        />
      </div>
    </section>

    <section class="home-cta">
      <div class="cta-inner section-wrap">
        <p class="eyebrow">READY WHEN YOU ARE</p>
        <h2>Your people are out there.</h2>
        <AppButton label="Open the student directory" color="#145bff" @click="visitStudents" />
      </div>
    </section>
  </div>
</template>
