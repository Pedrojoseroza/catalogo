<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <header>
    <ul>
      <li>
        <router-link to="/">
          Home
        </router-link>
      </li>
      <li>
        <router-link  to="/Alimentos">Alimentos</router-link>
      </li>
      <li>
        <router-link to="">
          Higiene
        </router-link>
      </li>
    </ul>
  </header>
</template>

<style scoped>

</style>
