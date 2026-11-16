<script setup>
const props = defineProps(props {
  theirinfo: {
    type: Object,
        required
:
  true
}
}
)
</script>

<template>

  <p class="faculty-contact-card">
    <strong>{{ props.theirInfo.fName }}  {{props.theirInfo.lName }}</strong><br/>
    {{props.theirinfo.title}}<br/>
    {{props.theirinfo.address}}<br/>
    {{props.theirinfo.phoneNumber}}<br/>
    {{props.theirinfo.email}}<br/>
  </p>

</template>

<style scoped>

</style>