<script setup>
import router from '@/router';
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
        <router-link  to="/alimentos">Alimentos</router-link>
      </li>
      <li>
        <router-link to="/higiene">
          Higiene
        </router-link>
      </li>
      <li>
        <router-link to="/brinquedos">
          Brinquedos
        </router-link>
      </li>
      <li>
        <router-link to="/acessorios">
          Acessórios
        </router-link>
      </li>
    </ul>
  </header>
</template>

<style scoped>
ul {
  display: flex;
  gap: 10px;
}
ul li a:hover {
  color: red;
}
</style>
