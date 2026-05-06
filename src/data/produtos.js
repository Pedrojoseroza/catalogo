import { ref } from "vue"

const produtos = ref([
  { id: 1, nome: 'Ração Premium Cães', preco: 120, categoria: 'Alimentos', imagem:'image_racao.jpg' },
  { id: 2, nome: 'Ração Gatos Castrados', preco: 95, categoria: 'Alimentos', imagem:'racao_gato.jpg' },
  { id: 3, nome: 'Petisco Natural', preco: 18, categoria: 'Alimentos', imagem:'image_petisco.jpg'},
  { id: 4, nome: 'Brinquedo Bola', preco: 22, categoria: 'Brinquedos',  imagem: 'image_bola.jpg' },
  { id: 5, nome: 'Mordedor de Corda', preco: 30, categoria: 'Brinquedos', imagem: 'imagem_corda.jpg'},
  { id: 6, nome: 'Shampoo Pet', preco: 35, categoria: 'Higiene', imagem: 'shampoo_cao.jpg' },
  { id: 7, nome: 'Tapete Higiênico', preco: 42, categoria: 'Higiene', imagem: 'tapete_higienico.jpg'},
  { id: 8, nome: 'Coleira Azul', preco: 28, categoria: 'Acessórios', imagem: 'coleira_azul.jpg' },
  { id: 9, nome: 'Guia de Passeio', preco: 40, categoria: 'Acessórios', imagem: 'guia_de_passeio.jpg'},
])

export { produtos as listaProdutos}
