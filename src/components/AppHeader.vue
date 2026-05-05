<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <nav>
      <ul>
        <li>
          <router-link to="/"> Home </router-link>
        </li>
        <li>
          <router-link to="/alimentos">Alimentos</router-link>
        </li>
        <li>
          <router-link to="/higiene"> Higiene </router-link>
        </li>
        <li>
          <router-link to="/brinquedos"> Brinquedos </router-link>
        </li>
        <li>
          <router-link to="/acessorios"> Acessórios </router-link>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  position: fixed;
  top: 0;
  width: 100%;
  background-color: #f8f8f8;
  z-index: 100;
  padding: 16px;
  border-bottom: 1px solid #ddd;
  box-sizing: border-box;
}
nav ul {
  display: flex;
  gap: 16;
  justify-content: space-evenly;
}
nav ul li {
  list-style-type: none;
  padding: 10px;
}
ul li:hover {
  transform: 2s, background-color;
  background-color: rgb(41, 131, 41);
}
</style>
