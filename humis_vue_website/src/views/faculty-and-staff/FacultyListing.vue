<script setup>

</script>

<template>
  <H5>Faculty listing</H5>

  <p>This should be my faculty listing CONTENT file</p>

  <pre>{{ facultyData }}</pre>

  <faculty-contact-card
      v-for="facultyMember in facultyData"
      :their-info="facultyMember"/>

</template>

<style scoped>

</style>