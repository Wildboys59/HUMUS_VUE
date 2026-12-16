<script setup>
import InnerLayout from "@/views/layouts/inner-layout.vue";
</script>

<template>
  <inner-layout>
    <section class="contact">

      <div class="line"></div>

      <h4>CONTACT INFORMATION</h4>

      <div class="person-new">
        <div class="bigname">U.S. MAIL</div>
        <div class="information">University of Utah</div>
        <div class="information">Department of History</div>
        <div class="backinfo">380 S 1400 E RM 211</div>
        <div class="backinfo">Salt Lake City, UT 84112-0311</div>

        <div class="person-new">
          <div class="bigname">CAMPUS MAIL</div>
          <div class="information">Department of History</div>
          <div class="information">211 C HALL</div>

          <div class="person-new">
            <div class="bigname">PHONE</div>
            <div class="information">(801) 581-6121</div>

            <div class="person-new">
              <div class="bigname">FAX</div>
              <div class="information">(801) 585-0580</div>

              <div class="person-new">
                <div class="bigname">HOURS</div>
                <div class="information">Monday - Friday</div>
                <div class="information">8:00 AM - 5:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </inner-layout>
</template>

<style scoped>

div.bigname {
  font-weight: 700;
  margin-top: 30px;
  margin-bottom: 5px;
}

</style>