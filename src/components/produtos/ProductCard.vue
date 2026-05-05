<script setup>
import { ref } from 'vue'
import buttonChild from '../buttonChild.vue'
import { formatarPreco } from '@/utils/ProdutosUtils'
import ButtonChild from '../buttonChild.vue'
defineProps(['id', 'nome', 'preco', 'imagem'])
const emits = defineEmits('clique')
</script>

<template>
  <div class="produto-card">
    <div>
      <h2>
        {{ nome }}
      </h2>
      <p>Preço: {{ formatarPreco(preco) }}</p>
    </div>
    <div>
      <img :src="'/public/images/' + imagem" alt="imagem_produto" class="produto-imagem" />
    </div>
    <ButtonChild @click="$emit('clique')">Editar</ButtonChild>
  </div>
</template>

<style scoped>
.product-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #ccc;
  padding: 16px;
  margin-bottom: 16px;
}
.produto-imagem {
  max-height: 25vh;
}
</style>
