import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import * as argon2 from 'argon2';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const trabajos = [
  { titulo: 'Polilla', estilo: 'Tradicional', temas: ['Animales'], dibujo: 'polilla', publicado: true },
  { titulo: 'Daga', estilo: 'Tradicional', temas: ['Objetos'], dibujo: 'daga', publicado: true },
  { titulo: 'Rosa', estilo: 'Tradicional', temas: ['Flores'], dibujo: 'rosa', publicado: true },
  { titulo: 'Lobo', estilo: 'Blackwork', temas: ['Animales'], dibujo: 'lobo', publicado: true },
  { titulo: 'Vela', estilo: 'Neotradicional', temas: ['Objetos'], dibujo: 'vela', publicado: true },
  { titulo: 'Ojo que llora', estilo: 'Neotradicional', temas: ['Místico'], dibujo: 'ojo', publicado: true },
  { titulo: 'Diseño en borrador', estilo: 'Realismo', temas: ['Animales'], dibujo: 'daga', publicado: false },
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

  for (const { titulo, publicado, estilo, temas, dibujo } of trabajos) {
    await prisma.trabajo.create({
      data: {
        titulo,
        publicado,
        fotos: { create: { url: `/demo/${dibujo}.svg`, tipo: 'DISENO' } },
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