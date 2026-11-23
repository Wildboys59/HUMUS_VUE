<script setup>
const props = defineProps({
  theirInfo: {
    type: Object,
    required: true
  }
})
</script>

<template>

  <p class="faculty-contact-card">
    <span class="name">{{ props.theirInfo.first_name }} {{ props.theirInfo.last_Name }}</span>
    <span class="title">{{ props.theirInfo.title }}</span>
    <span class="address">{{ props.theirInfo.address }}</span>
    <a :href="'tel: ' + props.theirInfo.phoneNumber" v-text="props.theirInfo.phoneNumber"/>
    <a :href="'mailto: ' + props.theirInfo.email" v-text="props.theirInfo.email"/>
  </p>

</template>

<style scoped>
p.faculty-contact-card {
  span {
    display: block;

    &.name {
      font-weight: bold;
    }
  }

  a {
    display: block;
    color: black;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>