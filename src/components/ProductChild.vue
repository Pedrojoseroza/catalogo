<script setup>
const props = defineProps(['nome', 'preco', 'categoria'])
import buttonChild from './buttonChild.vue'
import { formatarPreco } from '@/utils/ProdutosUtils'
defineEmits(['alterarPreco'])

const getIcon = (categoria) => {
  const icons = {
    'Alimentos': '🍖',
    'Higiene': '🧼',
    'Brinquedos': '🎾',
    'Acessórios': '🦴'
  }
  return icons[categoria] || '🐾'
}

const getCategoryColor = (categoria) => {
  const colors = {
    'Alimentos': '#ee5a24',
    'Higiene': '#00f2fe',
    'Brinquedos': '#38f9d7',
    'Acessórios': '#fa709a'
  }
  return colors[categoria] || '#667eea'
}
</script>

<template>
  <li class="product-card">
    <div class="card-header" :style="{ background: `linear-gradient(135deg, ${getCategoryColor(categoria)} 0%, ${getCategoryColor(categoria)}dd 100%)` }">
      <span class="category-icon">{{ getIcon(categoria) }}</span>
    </div>
    <div class="card-body">
      <h2 class="product-name">
        {{ nome }}
      </h2>
      <span class="product-price">
        {{ formatarPreco(preco) }}
      </span>
      <div class="card-actions">
        <buttonChild @clique="$emit('alterarPreco')" class="edit-btn">Corrigir Preço</buttonChild>
      </div>
    </div>
  </li>
</template>

<style scoped>
.product-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.card-header {
  padding: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100px;
}

.category-icon {
  font-size: 3rem;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2));
}

.card-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.product-name {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2d3436;
  margin: 0;
  text-align: center;
  line-height: 1.3;
}

.product-price {
  font-size: 1.5rem;
  font-weight: 800;
  color: #00b894;
  background: linear-gradient(135deg, #00b894 0%, #00d2a0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.card-actions {
  width: 100%;
  margin-top: 0.5rem;
}

.edit-btn {
  width: 100%;
}

@media (max-width: 480px) {
  .category-icon {
    font-size: 2.5rem;
  }
  
  .product-name {
    font-size: 1rem;
  }
  
  .product-price {
    font-size: 1.3rem;
  }
}
</style>
