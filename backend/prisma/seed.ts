import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const pets = [
    {
      name: 'Kyba',
      breed: 'Cat',
      age: 2,
      imageUrl: '/img/pets/1.png',
    },
    {
      name: 'Rotty',
      breed: 'Bird',
      age: 1,
      imageUrl: '/img/pets/2.png',
    },
    {
      name: 'Fexxie',
      breed: 'Fox',
      age: 3,
      imageUrl: '/img/pets/3.png',
    },
    {
      name: 'Kirra',
      breed: 'Cat',
      age: 2,
      imageUrl: '/img/pets/4.png',
    },
    {
      name: 'Jasper',
      breed: 'Dog',
      age: 4,
      imageUrl: '/img/pets/11.png',
    },
  ];

  for (const pet of pets) {
    await prisma.pet.create({
      data: pet,
    });
  }

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
