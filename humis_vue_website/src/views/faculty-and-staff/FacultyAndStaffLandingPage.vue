<script setup>


</script>

<template>

  <inner-layout>

    <twp-column-layout>
      <template #left-top>
        <faculty-nav>
      <template/>

      <template #left-bottom>

        <facultyHeads/>
      </template>

      <template #right-side>
        <router-view/>
      </template>
    </twp-column-layout>

  </inner-layout>


</template>

<style scoped>

</style>