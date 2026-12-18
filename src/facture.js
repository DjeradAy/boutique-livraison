import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

export function calculerFacture (articles, options = {}) {
  const sousTotal = calculerTotal(articles)
  let apresRemise = sousTotal

  if (options.code) {
    apresRemise = appliquerCodePromo(sousTotal, options.code)
  }

  const frais = calculerFrais(apresRemise, options.express)
  const total = apresRemise + frais

  return {
    sousTotal: Number(sousTotal.toFixed(2)),
    apresRemise: Number(apresRemise.toFixed(2)),
    frais: Number(frais.toFixed(2)),
    total: Number(total.toFixed(2))
  }
}