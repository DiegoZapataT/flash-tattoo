import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import * as argon2 from 'argon2';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const trabajos = [
  {
    titulo: 'Guerrero de anime',
    estilo: 'Tradicional',
    temas: ['Anime', 'Personajes'],
    publicado: true,
  },
  {
    titulo: 'Lobo entre pinos',
    estilo: 'Blackwork',
    temas: ['Animales', 'Naturaleza'],
    publicado: true,
  },
  {
    titulo: 'Rosa y daga',
    estilo: 'Tradicional',
    temas: ['Flores'],
    publicado: true,
  },
  {
    titulo: 'Diseño en borrador',
    estilo: 'Realismo',
    temas: ['Animales'],
    publicado: false,
  },
];

async function main() {
  const clave = process.env.CLAVE_DEMO;
  if (!clave) throw new Error('Falta CLAVE_DEMO en .env');

  const claveHash = await argon2.hash(clave);
  const tatuador = await prisma.tatuador.upsert({
    where: { correo: 'demo@flash.cl' },
    update: { claveHash },
    create: {
      nombre: 'Artista de ejemplo',
      correo: 'demo@flash.cl',
      claveHash,
    },
  });

  // Borra los trabajos de ejemplo para no repetirlos
  await prisma.trabajo.deleteMany({ where: { tatuadorId: tatuador.id } });

  for (const { titulo, publicado, estilo, temas } of trabajos) {
    await prisma.trabajo.create({
      data: {
        titulo,
        publicado,
        tatuador: { connect: { id: tatuador.id } },
        estilo: {
          connectOrCreate: {
            where: { nombre: estilo },
            create: { nombre: estilo },
          },
        },
        temas: {
          connectOrCreate: temas.map((nombre) => ({
            where: { nombre },
            create: { nombre },
          })),
        },
      },
    });
  }

  console.log(`${trabajos.length} trabajos creados`);
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}