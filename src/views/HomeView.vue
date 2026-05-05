<script setup>
import router from '@/router';
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="home-container">
    <header class="header">
      <div class="header-content">
        <h1 class="logo">🐾 PetShop Catálogo</h1>
        <p class="subtitle">Tudo que seu pet precisa em um só lugar</p>
      </div>
    </header>

    <nav class="nav-container">
      <div class="nav-grid">
        <router-link to="/alimentos" class="nav-card nav-card-alimentos">
          <span class="nav-icon">🍖</span>
          <span class="nav-label">Alimentos</span>
        </router-link>
        <router-link to="/higiene" class="nav-card nav-card-higiene">
          <span class="nav-icon">🧼</span>
          <span class="nav-label">Higiene</span>
        </router-link>
        <router-link to="/brinquedos" class="nav-card nav-card-brinquedos">
          <span class="nav-icon">🎾</span>
          <span class="nav-label">Brinquedos</span>
        </router-link>
        <router-link to="/acessorios" class="nav-card nav-card-acessorios">
          <span class="nav-icon">🦴</span>
          <span class="nav-label">Acessórios</span>
        </router-link>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.home-container {
  min-height: 100vh;
  padding: 0;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 4rem 2rem 3rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.header::before {
  content: '';
  position: absolute;
  bottom: -50px;
  left: 0;
  right: 0;
  height: 100px;
  background: #f5f7fa;
  border-radius: 50% 50% 0 0;
}

.header-content {
  position: relative;
  z-index: 1;
}

.logo {
  font-size: 3rem;
  font-weight: 800;
  color: #fff;
  margin: 0 0 0.5rem;
  text-shadow: 2px 4px 6px rgba(0, 0, 0, 0.2);
  letter-spacing: -1px;
}

.subtitle {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  font-weight: 400;
}

.nav-container {
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.nav-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.nav-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1.5rem;
  border-radius: 20px;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
}

.nav-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.nav-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.nav-card:hover::before {
  opacity: 1;
}

.nav-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  transition: transform 0.3s ease;
}

.nav-card:hover .nav-icon {
  transform: scale(1.2) rotate(10deg);
}

.nav-label {
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.nav-card-alimentos {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
  color: #fff;
}

.nav-card-higiene {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
}

.nav-card-brinquedos {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  color: #fff;
}

.nav-card-acessorios {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: #fff;
}

@media (max-width: 768px) {
  .logo {
    font-size: 2rem;
  }
  
  .subtitle {
    font-size: 1rem;
  }
  
  .nav-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .nav-card {
    padding: 2rem 1rem;
  }
  
  .nav-icon {
    font-size: 2.5rem;
  }
  
  .nav-label {
    font-size: 1.1rem;
  }
}
</style>
