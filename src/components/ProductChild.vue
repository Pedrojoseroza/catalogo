<script setup>
const props = defineProps(["dados"]);
const { nome, preco, categoria } = props.dados
import buttonChild from './buttonChild.vue';
defineEmits(['alterarPreco']);
</script>

<template>
  <li class="item">
    <h2>
      {{ nome }}
    </h2>
    <span>
      - R$
      {{ preco }}

      ({{ categoria }})
    </span>
    <buttonChild @clique="$emit('alterarPreco')">Corrigir Preço</buttonChild>
  </li>
</template>

<style scoped>
li {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
h2 {
  font-size: 1rem;
  font-weight: normal;
}
</style>
