<script setup>

</script>

<template>
  <section class="undergrad-nav">
    <h1>UNDERGRAD STUDENTS</h1>

    <div class="links">
      <a href="#">Advising</a>
      <router-link to="{name: 'faculty-listing'} ">Faculty listings</router-link>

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

  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 4px;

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