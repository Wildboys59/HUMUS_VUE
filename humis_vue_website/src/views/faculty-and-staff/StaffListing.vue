<script setup>
import facultyAndStaffTogether from "@data/faculty-and-staff-together-data.js"
import FacultyContactCard from "@/views/faculty"
</script>

<template>
  <h5>Staff Listing</h5>

  <faculty-contact-card
    v-for="person in facultyAndStaffTogether.filter(item => item.meta.hideme)
</template>

<style scoped>

</style>