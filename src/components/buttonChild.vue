<script setup>
defineEmits(['clique'])
</script>

<template>
  <button @click.prevent="$emit('clique')">
    <slot> </slot>
  </button>
</template>

<style scoped>
button {
  background-color: rgb(81, 12, 83);
  padding: 5px 10px;
  color: rgb(247, 223, 193);
  border: 1.5px solid rgb(151, 134, 114);
}
button:hover {
  cursor: pointer;
}
</style>
