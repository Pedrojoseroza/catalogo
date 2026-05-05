<script setup>
// import { listaProdutos } from './data/produtos'
// import ProductChild from './components/ProductChild.vue'
// import { ref} from 'vue'
// import ButtonChild from './components/buttonChild.vue'
// import { RouterView } from 'vue-router'
// const estaAlterando = ref(false)
// const indice = ref(-1)
// const valor = ref(0)
// const produtos = ref(listaProdutos)
// function salvarPreco() {
//   produtos.value[indice.value].preco = valor.value
//   estaAlterando.value = false
// }
// function comecarAlterar(id) {
//   estaAlterando.value = true
//   indice.value = produtos.value.findIndex((p) => p.id === id)
//   valor.value = produtos.value[indice.value].preco
//   console.log(indice.value)
// }
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <header>
    <AppHeader />
  </header>
  <main>
    <RouterView></RouterView>
  </main>
  <!-- <div class="container">
    <div>
      <h1>Catalógo produtos</h1>
      <ul>
        <li v-for="produto in listaProdutos" :key="produto.id">
          <ProductChild
            :categoria="produto.categoria"
            :nome="produto.nome"
            :preco="produto.preco"
            @alterar-preco="comecarAlterar(produto.id)"
          ></ProductChild>
        </li>
      </ul>
      <div v-show="estaAlterando">
        <label
          >Preço
          <input type="number" placeholder="Coloque o novo preço" v-model.number="valor" />
          <ButtonChild @clique="salvarPreco">Salvar</ButtonChild>
        </label>
      </div>
    </div>
  </div> -->
</template>

<style scoped></style>
