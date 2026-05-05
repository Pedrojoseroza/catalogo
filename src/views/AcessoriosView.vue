<script setup>
import { ref } from 'vue'
import { listaProdutos } from '@/data/produtos'
import ProductChild from '@/components/ProductChild.vue'
const produtos = ref(listaProdutos);

const produtosFiltrados = produtos.value.filter((p) => p.categoria == 'Acessórios');

</script>

<template>
  <div class="view-container">
    <header class="view-header header-acessorios">
      <router-link to="/" class="back-btn">← Voltar</router-link>
      <h1 class="view-title">🦴 Acessórios</h1>
      <p class="view-subtitle">Estilo e praticidade para seu pet</p>
    </header>
    <div class="products-grid">
      <ul class="product-list">
        <ProductChild
          v-for="produto in produtosFiltrados" :key="produto.id"
          :nome="produto.nome"
          :preco="produto.preco.toFixed(2)"
          :categoria="produto.categoria"
        ></ProductChild>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.view-container {
  min-height: 100vh;
  background: #f5f7fa;
}

.view-header {
  padding: 3rem 2rem 2.5rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.view-header::before {
  content: '';
  position: absolute;
  bottom: -30px;
  left: 0;
  right: 0;
  height: 60px;
  background: #f5f7fa;
  border-radius: 50% 50% 0 0;
}

.header-acessorios {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.back-btn {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  z-index: 1;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-4px);
}

.view-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #fff;
  margin: 0 0 0.5rem;
  text-shadow: 2px 4px 6px rgba(0, 0, 0, 0.2);
}

.view-subtitle {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  margin: 0;
}

.products-grid {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .view-title {
    font-size: 1.8rem;
  }
  
  .view-subtitle {
    font-size: 0.95rem;
  }
  
  .products-grid {
    padding: 1.5rem;
  }
  
  .product-list {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
