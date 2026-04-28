import { moedaPais } from './global'
import { idioma } from './global'

function formatarPreco(valor) {
  return Number(valor).toLocaleString(idioma, {
    style: 'currency',
    currency: moedaPais,
  })
}
export { formatarPreco }
