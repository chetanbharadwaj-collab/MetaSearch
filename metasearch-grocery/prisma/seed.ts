import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const products = [
    { name: 'Bananas (1kg)', store: 'FreshMart', price: 1.99, image: '' },
    { name: 'Bananas (1kg)', store: 'QuickShop', price: 2.29, image: '' },
    { name: 'Bananas (1kg)', store: 'DailyGrocery', price: 1.89, image: '' }
  ]

  for (const p of products) {
    await prisma.product.create({ data: p })
  }
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect()
  })
