import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'admin@patasfelizes.org' },
    update: {},
    create: {
      email: 'admin@patasfelizes.org',
      name: 'Admin Patas Felizes',
      role: 'ABRIGO',
    },
  });

  const shelter = await prisma.shelter.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      name: 'Abrigo Patas Felizes',
      bio: 'Dedicados a encontrar lares para animais resgatados.',
      location: 'São Paulo, SP',
      contact: '(11) 99999-9999',
      userId: user.id,
    },
  });

  console.log('Seed concluído:', { user, shelter });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
