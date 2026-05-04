<script setup>
import { ref } from 'vue'
import { listaProdutos } from '@/data/produtos'
import ProductChild from '@/components/ProductChild.vue'
const produtos = ref(listaProdutos);

const produtosFiltrados = produtos.value.filter((p) => p.categoria == 'Acessórios');

</script>

<template>
  <div class="container">
    <div>

      <h1>
        Acessórios
      </h1>
      <div class="produtos">
        <ul>
          <ProductChild
            v-for="produto in produtosFiltrados" :key="produto.id"
            :nome="produto.nome"
            :preco="produto.preco.toFixed(2)"
            :categoria="produto.categoria"
          ></ProductChild>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  text-align: center;
}
</style>
