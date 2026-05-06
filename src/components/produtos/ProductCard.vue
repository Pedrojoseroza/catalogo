<script setup>
import { ref } from 'vue'
import buttonChild from '../buttonChild.vue'
import { formatarPreco } from '@/utils/ProdutosUtils'
import ButtonChild from '../buttonChild.vue'
defineProps(['id', 'nome', 'preco', 'imagem'])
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
    <div class="botao">
      <ButtonChild @click="$emit('clique')">Editar</ButtonChild>
    </div>
  </div>
</template>

<style scoped>

.produto-card {
  margin: 0 10px;
  background-color: rgba(201, 198, 198, 0.685);
  padding: 10px 0 30px 0;
  text-align: center;
  border-radius: 5px;
  width: 23vw;
}
.produto-card:hover {
  width: 24vw;
  background-color: rgba(201, 198, 198, 0.877);
}
.produto-card h2 {
  text-align: center;
}
.produto-imagem {
  height: 25vh;
  margin-bottom: 15px;
}
</style>

