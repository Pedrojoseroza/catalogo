<script setup>
import { ref } from 'vue';
import buttonChild from '../buttonChild.vue';
import { formatarPreco } from '@/utils/ProdutosUtils';
import ButtonChild from '../buttonChild.vue';
defineProps(['nome', 'id', 'preco', 'categoria']);
const novoPreco = ref(0);
</script>

<template>
  <div class="overlay">
    <div class="produto-dialog">
      <h2>Nome: {{ nome }}</h2>
      <p>
        {{ formatarPreco(preco) }}
      </p>
      <p>
        Categoria: {{ categoria }}
      </p>
      <input type="number" v-model.number="novoPreco">
      <ButtonChild>
        Corrigir Preço
      </ButtonChild>
      <ButtonChild>
        Cancelar
      </ButtonChild>
    </div>
  </div>
</template>

<style scoped>

</style>
