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
  <section class="about-page">
    <div class="about-hero section-wrap">
      <div class="about-heading">
        <p class="eyebrow"><span class="eyebrow-dot"></span> ABOUT THE NETWORK</p>
        <h1>One campus.<br /><span>Infinite energy.</span></h1>
        <p class="about-intro">
          A2O University is a student community for sharing ideas, finding collaborators, and making
          campus feel a little more like yours.
        </p>
        <AppButton label="Find your people" color="#145bff" @click="visitStudents" />
      </div>
      <div class="about-signal">
        <span class="signal-line"></span>
        <span class="signal-orbit"></span>
        <span class="signal-core">A2O</span>
        <span class="signal-caption">BUILT TO CONNECT<br />READY TO CREATE</span>
      </div>
    </div>

    <div class="about-stats">
      <div class="stats-inner section-wrap">
        <div><strong>01</strong><span>shared campus</span></div>
        <div><strong>∞</strong><span>ways to grow</span></div>
        <div><strong>YOU</strong><span>make the difference</span></div>
      </div>
    </div>

    <section class="about-values section-wrap">
      <div class="section-heading">
        <div>
          <p class="eyebrow">OUR NORTH STAR</p>
          <h2>Better, <span>together.</span></h2>
        </div>
        <p class="section-intro">
          A strong community doesn’t ask you to fit a mold. It gives you space to bring your own
          perspective and build something meaningful with others.
        </p>
      </div>
      <div class="info-grid">
        <InfoCard
          number="01"
          title="Stay curious"
          description="Ask questions, explore new interests, and learn from people with different paths."
        />
        <InfoCard
          number="02"
          title="Show up for each other"
          description="Small acts of support turn a group of students into a community."
        />
        <InfoCard
          number="03"
          title="Leave a little brighter"
          description="Share what you know and help make the next person’s experience better."
        />
      </div>
    </section>
  </section>
</template>
