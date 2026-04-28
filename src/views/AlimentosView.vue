<script setup>
import { ref } from 'vue'
import { listaProdutos } from '@/data/produtos'
import ProductChild from '@/components/ProductChild.vue'
const produtos = ref(listaProdutos)
produtos.value = produtos.value.filter((p) => p.categoria == 'Alimento')
</script>

<template>
  <div class="container">
    <h1>
      Alimentos
    </h1>
    <div class="produtos">
      <ul>
        <ProductChild
          v-for="produto in produtos" :key="produto.id"
          :nome="produto.nome"
          :preco="produto.preco"
        ></ProductChild>
      </ul>
    </div>
  </div>
</template>

<style scoped></style>
