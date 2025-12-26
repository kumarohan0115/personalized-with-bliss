import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const crochetCategory = await prisma.category.create({
    data: { name: 'Crochet Products' },
  });

  const resinCategory = await prisma.category.create({
    data: { name: 'Resin Products' },
  });

  const hampersCategory = await prisma.category.create({
    data: { name: 'Hampers & Gift Collections' },
  });

  await prisma.product.createMany({
    data: [
      { name: 'Rose Flower', description: 'A timeless handmade forever flower...', price: 199, images: [], categoryId: crochetCategory.id },
      { name: 'Sunflower', description: 'Bring sunshine into your day...', price: 250, images: [], categoryId: crochetCategory.id },
      { name: 'Tulip Flower', description: 'Elegant handmade forever tulip crochet...', price: 199, images: [], categoryId: crochetCategory.id },
      { name: 'Sunflower Pot', description: 'A charming desk buddy...', price: 329, images: [], categoryId: crochetCategory.id },
      { name: 'Flower Keychain', description: 'Cute and colorful handmade crochet flower keychain...', price: 150, images: [], categoryId: crochetCategory.id },
      { name: 'Bunny Keychain', description: 'Adorable bunny crochet keychain...', price: 180, images: [], categoryId: crochetCategory.id },
      { name: 'Daisy Keychain', description: 'Simple yet charming crochet daisy keychain...', price: 120, images: [], categoryId: crochetCategory.id },
      { name: 'Sunflower Keychain', description: 'Brighten your day with this cheerful crochet sunflower keychain...', price: 150, images: [], categoryId: crochetCategory.id },
      { name: 'Bow Keychain', description: 'Elegant and cute crochet bow keychain...', price: 150, images: [], categoryId: crochetCategory.id },
      { name: 'Blue Evil Eye Keychain', description: 'Handmade crochet evil eye keychain for protection and style...', price: 150, images: [], categoryId: crochetCategory.id },
      { name: 'Pink Evil Eye Keychain', description: 'Soft pink crochet evil eye keychain...', price: 150, images: [], categoryId: crochetCategory.id },
      { name: 'Tulip Keychain', description: 'Delicately crafted crochet tulip keychain...', price: 180, images: [], categoryId: crochetCategory.id },
      { name: 'Resin Alphabet Keychain', description: 'Beautifully crafted resin alphabet keychain...', price: 150, images: [], categoryId: resinCategory.id },
      { name: 'Ganesh Ji Resin Standee (2 inches)', description: 'Grace your desk or shelf...', price: 150, images: [], categoryId: resinCategory.id },
      { name: 'Personalised Resin Wedding Card with Premium Box', description: 'A luxurious, handcrafted resin wedding card...', price: 3000, images: [], categoryId: resinCategory.id },
      { name: 'Resin Card', description: 'Elegant and stylish handcrafted resin card...', price: 1800, images: [], categoryId: resinCategory.id },
      { name: 'Name Resin Keychain', description: 'Custom resin keychain with your name or initials...', price: 199, images: [], categoryId: resinCategory.id },
      { name: 'Resin Diary', description: 'Handcrafted resin-covered diary with personalization...', price: 1199, images: [], categoryId: resinCategory.id },
      { name: 'Resin Photo Frame (8 inches)', description: 'Beautiful 8-inch resin photo frame...', price: 1199, images: [], categoryId: resinCategory.id },
      { name: 'Resin Photo Frame (6 inches)', description: 'Elegant 6-inch resin frame...', price: 899, images: [], categoryId: resinCategory.id },
      { name: 'Resin Personalised Fridge Magnet', description: 'Add charm to your fridge...', price: 150, images: [], categoryId: resinCategory.id },
      { name: 'Birthday Hampers', description: 'Curated with love for the perfect celebration...', price: 0, images: [], categoryId: hampersCategory.id },
      { name: 'Anniversary Hampers', description: 'Elegant, romantic, and memorable...', price: 0, images: [], categoryId: hampersCategory.id },
      { name: 'Gifts for Girls', description: 'Cute, stylish, and charming...', price: 0, images: [], categoryId: hampersCategory.id },
      { name: 'Gifts for Boys', description: 'Trendy and thoughtful...', price: 0, images: [], categoryId: hampersCategory.id },
      { name: 'Gifts Under ₹500', description: 'Budget-friendly yet beautiful...', price: 0, images: [], categoryId: hampersCategory.id },
      { name: 'Gifts Under ₹1000', description: 'Premium gifts that still fit your budget...', price: 0, images: [], categoryId: hampersCategory.id },
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
