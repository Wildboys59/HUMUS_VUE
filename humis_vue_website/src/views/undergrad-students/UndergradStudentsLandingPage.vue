<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/components/UndergradNav.vue";

import {useRoute} from "vue-router";

const route = useRoute();
</script>

<template>

  <inner-layout>

    <h1 v-if="route.name === 'page-one-of-undergrad-students-section'">Undergraduate Students</h1>

    <two-column-layout>

      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        <router-view/>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>

</style>