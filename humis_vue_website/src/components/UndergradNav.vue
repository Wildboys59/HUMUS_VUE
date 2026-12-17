<script setup>
import {useRoute} from "vue-router";

const route = useRoute();
</script>

<template>

  <section class="undergrad-nav">

    <h5 v-if="route.name !== 'page-one-of-undergrad-students-section'">Undergraduate Students</h5>

    <div class="links">

      <router-link :to="{ name: 'advising'} ">Advising</router-link>

      <a href="#">Requirements</a>

      <a href="#">Scholarships</a>

      <a href="#">Graduation</a>

      <a href="#">Handbook</a>

      <a href="#">Student Advisory Committee</a>

      <a href="#">Phi Alpha Theta</a>
    </div>
  </section>
</template>

<style scoped>
section.undergrad-nav {

  h5 {
    text-align: left;
  }

  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 4px;
    padding-top: 1rem;

    a {
      color: var(--black);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &.router-link-active {
        font-weight: bold;
      }
    }

    .indented {
      margin-left: 1rem;
      display: flex;
      flex-direction: column;

      a {
        color: var(--burgundy);
      }
    }
  }
}
</style>