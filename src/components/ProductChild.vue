<script setup>
const props = defineProps(['nome', 'preco'])
import buttonChild from './buttonChild.vue'
import { formatarPreco } from '@/utils/ProdutosUtils'
defineEmits(['alterarPreco'])
</script>

<template>
  <li class="item">
    <h2>
      {{ nome }}
    </h2>
    <span>
      {{ formatarPreco(preco) }}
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
  font-size: 1.5rem;
  font-weight: bold;
}
li span {
  margin: 0 10px;
}
</style>
