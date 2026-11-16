<script setup>


</script>

<template>

  <inner-layout>

    <p>Faculty page</p>

    <twp-column-layout>
      <template #left-top>
        Faculty and staff content for the top of the left column
      </template>

      <template #left-bottom>
        this should be that list of the department heads
        <facultyHeads/>
      </template>

      <template #right-side>
        This could be all the content for Mr. Basso
      </template>
    </twp-column-layout>

  </inner-layout>


</template>

<style scoped>

</style>