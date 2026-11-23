<script setup>
import FacultyContactCard from "@/views/faculty-and-staff/FacultyContactCard.vue";

const ericH = { /* Javascript Object */
  First_Name: 'Eric',
  Last_Name: 'Hinderaker',
  title: 'Department Chair',
  address: '308 Carlson Hall',
  phoneNumber: '581-5685',
  email: 'ehinderaker@history.utah.edu'
}

const aBiesinger = {
  First_Name: 'Amanda',
  Last_Name: 'Biesinger',
  title: 'Undergraduate Advisor',
  address: '211 Carlson Hall',
  phoneNumber: '581-6420',
  email: 'amanda.biesinger@utah.edu',
}

const rHorn = {
  First_Name: 'Rebecca',
  Last_Name: 'Horn',
  title: 'Associate Chair',
  address: '211 Carlson Hall',
  phoneNumber: '581-5294',
  email: 'rebecca.horn@history.utah.edu',
}

const lAdams = {
  First_Name: 'Lindsay',
  Last_Name: 'Adams',
  title: 'Graduate Director',
  address: '211 Carlson Hall',
  phoneNumber: '581-8592',
  email: 'winthrop.adams@utah.edu',
}

const faculty = [ericH, aBiesinger, rHorn, lAdams]
</script>

<template>

  <faculty-contact-card v-for="somebody in faculty" :their-info="somebody"/>

</template>

<style scoped>

</style>