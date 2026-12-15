<script setup>
import AppButton from '../components/AppButton.vue'
import StudentCard from '../components/StudentCard.vue'

const students = [
  {
    name: 'Maya Santos',
    studentId: '2024-0182',
    course: 'Information Technology',
    year: 'Year 2',
    email: 'maya.santos@example.edu',
    accent: '#d9e8ff',
  },
  {
    name: 'Ethan Reyes',
    studentId: '2023-0417',
    course: 'Computer Science',
    year: 'Year 3',
    email: 'ethan.reyes@example.edu',
    accent: '#c8f4ff',
  },
  {
    name: 'Amara Cruz',
    studentId: '2025-0096',
    course: 'Information Systems',
    year: 'Year 1',
    email: 'amara.cruz@example.edu',
    accent: '#d6dcff',
  },
  {
    name: 'Noah Garcia',
    studentId: '2022-0273',
    course: 'Digital Design',
    year: 'Year 4',
    email: 'noah.garcia@example.edu',
    accent: '#d7f0ff',
  },
  {
    name: 'Leah Flores',
    studentId: '2024-0338',
    course: 'Information Technology',
    year: 'Year 2',
    email: 'leah.flores@example.edu',
    accent: '#e0eaff',
  },
  {
    name: 'Kai Mendoza',
    studentId: '2023-0155',
    course: 'Computer Science',
    year: 'Year 3',
    email: 'kai.mendoza@example.edu',
    accent: '#c3f5f0',
  },
]

function sayHello() {
  window.location.href = 'mailto:hello@example.edu'
}
</script>

<template>
  <section class="directory-page section-wrap">
    <div class="directory-heading">
      <div>
        <p class="eyebrow"><span class="eyebrow-dot"></span> NETWORK DIRECTORY / 001—006</p>
        <h1>Meet the <span>community.</span></h1>
      </div>
      <p>
        Different paths, shared ambition. Here are a few of the students making this community
        their own.
      </p>
    </div>

    <div class="directory-toolbar">
      <p><strong>{{ students.length }}</strong> students to meet</p>
      <AppButton label="Say hello" color="#145bff" @click="sayHello" />
    </div>

    <div class="student-grid">
      <StudentCard
        v-for="student in students"
        :key="student.studentId"
        v-bind="student"
      />
    </div>
  </section>
</template>
