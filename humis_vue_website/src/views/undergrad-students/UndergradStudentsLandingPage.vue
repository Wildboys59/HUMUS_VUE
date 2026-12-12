<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergrad-students/UndergradNav.vue";
</script>

<template>

  <inner-layout>

    <p>Faculty page</p>

    <two-column-layout>
      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        This will be the content needed here
        <router-view/>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>

</style>