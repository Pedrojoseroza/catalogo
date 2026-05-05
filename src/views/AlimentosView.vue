<script setup>
import { ref } from 'vue'
import { listaProdutos } from '@/data/produtos'
import ProductCard from '@/components/produtos/ProductCard.vue'
const produtos = ref(listaProdutos)

const produtosFiltrados = produtos.value.filter((p) => p.categoria == 'Alimentos')
</script>

<template>
  <div class="container">
    <div>
      <h1>Alimentos</h1>
      <div class="produtos">
        <ul>
          <ProductCard v-for="produto in produtosFiltrados"
          :nome="produto.nome"
          :preco="produto.preco"
          :id="produto.id"
          :imagem="produto.imagem"/>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  text-align: center;
}

ul {
  display: grid;
  grid-template-columns: 2fr 2fr 2fr;
}
ul:only-child{
  margin: 0 10px;
}
</style>
