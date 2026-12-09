export function createOrder(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload.items?.length) reject(new Error('Добавьте напиток в корзину'))
      else resolve({ id: Date.now(), ...payload })
    }, 700)
  })
}
