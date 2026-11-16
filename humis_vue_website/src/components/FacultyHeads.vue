<script setup>
import FacultyContactCard from "@/components/FacultyContactCard.vue"

const ericH = { /* Javascript Object */
  fName: 'Eric',
  lName: 'Hinderaker',
  title: 'Department Chair',
  address: '308 Carlson Hall',
  phoneNumber: '581-5685',
  email: 'ehinderaker@history.utah.edu'
}

const faculty = []
</script>

<template>

  <faculty-contact-card their-info="ericH"/>

</template>

<style scoped>

</style>