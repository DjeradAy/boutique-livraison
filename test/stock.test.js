import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

describe('verifierStock', () => {
  const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

  it('quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 3)).toBe(true)
  })

  it('quantité supérieure au stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
  })

  it('produit inconnu', () => {
    expect(() => verifierStock(stock, 'FAUX', 1)).toThrow('Produit inconnu')
  })

  it('quantité nulle', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
  })

  it('quantité négative', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', -1)).toThrow('Quantité invalide')
  })

  it('quantité décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })

  it('quantité égale au stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })
})