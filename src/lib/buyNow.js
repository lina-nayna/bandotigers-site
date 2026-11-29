import { currentPrice } from '../data/products'
import { trackInitiateCheckout } from './analytics'

/* "Buy now": slaat de winkelmand over en gaat met dit ene stuk (in de
   gekozen maat) meteen naar de Shopify-checkout. Wat er al in de
   winkelmand zit, blijft daar gewoon staan. */
export function buyNow(product, size) {
  const variantId = product.variantIds?.[size]
  if (!variantId) return false
  const price = currentPrice(product)
  trackInitiateCheckout([{
    handle: product.handle, name: product.name, sub: product.sub,
    size, priceNum: price, qty: 1,
  }], price)
  window.location.href = `https://shop.bandotigerss.com/cart/${variantId}:1`
  return true
}
