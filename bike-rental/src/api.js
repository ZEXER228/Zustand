export function createBooking(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload.items?.length) reject(new Error('Добавьте велосипед в заявку'))
      else resolve({ id: Date.now(), ...payload })
    }, 700)
  })
}
