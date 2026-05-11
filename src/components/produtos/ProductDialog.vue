<script setup>
import { ref } from 'vue';
import { formatarPreco } from '@/utils/ProdutosUtils';
import ButtonChild from '../buttonChild.vue';
defineProps(['nome', 'id', 'preco']);
defineEmits(['fecharJanela']);
const novoPreco = ref(0);
import { atualizaPreco } from '@/utils/ProdutosUtils';

</script>

<template>
  <div class="overlay">
    <div class="produto-dialog">
      <h2>Nome: {{ nome }}</h2>
      <p>
        Preço antigo: {{ formatarPreco(preco) }}
      </p>

      <input type="number" v-model.number="novoPreco">
      <br>
      <div>
      <ButtonChild @click="$emit('fecharJanela')">
        Cancelar
      </ButtonChild>

      <ButtonChild @click="$emit('fecharJanela'), atualizaPreco(id, novoPreco)">
        Corrigir Preço
      </ButtonChild>
      </div>

    </div>
  </div>
</template>

<style scoped>
.overlay {
  display: flex;
  position:fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  align-items: center;
  justify-content: center;
}
.overlay .produto-dialog {
  background-color: gainsboro;
  padding: 10px 30px;
}
.overlay .produto-dialog input {
  margin: 10px 20px;
}
.overlay .produto-dialog div {
  display: flex;
  justify-content: space-between;
}
</style>
