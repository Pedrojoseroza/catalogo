<script setup>
import { listaProdutos } from './data/produtos'
import ProductChild from './components/ProductChild.vue'
import { ref, watch } from 'vue';
import buttonChild from './components/buttonChild.vue';
import ButtonChild from './components/buttonChild.vue';
const estaAlterando = ref(false);
const indice = ref(-1);
const preco = ref(0);
const produtos = ref(listaProdutos);
function salvarPreco() {
  estaAlterando.value = false;
  indice.value = -1;
}

function comecarAlterar(id, valor) {
  estaAlterando.value = true;
  preco.value = valor;
  indice.value = id;
}
</script>

<template>
  <div class="container">
    <div>
      <h1>Catalógo produtos</h1>
      <ul>
        <li v-for="produto in produtos" :key="produto.id">
          <ProductChild :dados="produto" @alterar-preco="comecarAlterar(produto.id, produto.preco)"></ProductChild>
        </li>
      </ul>
      <div v-show="estaAlterando">
      <label>Preço
        <input type="text" placeholder="Coloque o novo preço" v-model.number="preco">
        <ButtonChild @clique="salvarPreco">Criar</ButtonChild>
      </label>
    </div>
    </div>
  </div>

</template>

<style scoped></style>
