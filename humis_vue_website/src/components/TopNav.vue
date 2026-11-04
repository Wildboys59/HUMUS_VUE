<script setup>

</script>

<template>
  <nav>
    <a href="#">Campus directory</a>
    <a href="#">Department Calendar</a>
    <a href="Contact-us.html">Contact us</a>

    <router-link :to=" { name: 'contact-us' }">
      Contact Us
    </router-link>

    <a href="#">
      <img src="@/assets/files/u_small.gif" alt="U of U Logo"/>
    </a>
  </nav>
</template>

<style scoped>

</style>