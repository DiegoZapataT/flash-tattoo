-- CreateEnum
CREATE TYPE "TipoFoto" AS ENUM ('DISENO', 'RESULTADO');

-- CreateEnum
CREATE TYPE "EstadoSolicitud" AS ENUM ('NUEVA', 'EN_REVISION', 'EN_CONVERSACION', 'AGENDADA', 'FINALIZADA', 'RECHAZADA', 'CANCELADA');

-- CreateTable
CREATE TABLE "Tatuador" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "claveHash" TEXT NOT NULL,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Tatuador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Estilo" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Estilo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tema" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Tema_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Trabajo" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "publicado" BOOLEAN NOT NULL DEFAULT false,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tatuadorId" INTEGER NOT NULL,
    "estiloId" INTEGER NOT NULL,
    "solicitudId" INTEGER,

    CONSTRAINT "Trabajo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Foto" (
    "id" SERIAL NOT NULL,
    "url" TEXT NOT NULL,
    "tipo" "TipoFoto" NOT NULL,
    "trabajoId" INTEGER NOT NULL,

    CONSTRAINT "Foto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Solicitud" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "correo" TEXT,
    "telefono" TEXT,
    "idea" TEXT NOT NULL,
    "fotoReferencia" TEXT,
    "tamanoCm" INTEGER,
    "zonaCuerpo" TEXT,
    "aColor" BOOLEAN,
    "fechaPreferida" DATE,
    "estado" "EstadoSolicitud" NOT NULL DEFAULT 'NUEVA',
    "motivoRechazo" TEXT,
    "creadaEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadaEn" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Solicitud_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_TemaToTrabajo" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_TemaToTrabajo_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Tatuador_correo_key" ON "Tatuador"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "Estilo_nombre_key" ON "Estilo"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "Tema_nombre_key" ON "Tema"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "Trabajo_solicitudId_key" ON "Trabajo"("solicitudId");

-- CreateIndex
CREATE INDEX "Trabajo_estiloId_idx" ON "Trabajo"("estiloId");

-- CreateIndex
CREATE INDEX "Foto_trabajoId_idx" ON "Foto"("trabajoId");

-- CreateIndex
CREATE INDEX "Solicitud_estado_idx" ON "Solicitud"("estado");

-- CreateIndex
CREATE INDEX "_TemaToTrabajo_B_index" ON "_TemaToTrabajo"("B");

-- AddForeignKey
ALTER TABLE "Trabajo" ADD CONSTRAINT "Trabajo_tatuadorId_fkey" FOREIGN KEY ("tatuadorId") REFERENCES "Tatuador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trabajo" ADD CONSTRAINT "Trabajo_estiloId_fkey" FOREIGN KEY ("estiloId") REFERENCES "Estilo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trabajo" ADD CONSTRAINT "Trabajo_solicitudId_fkey" FOREIGN KEY ("solicitudId") REFERENCES "Solicitud"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Foto" ADD CONSTRAINT "Foto_trabajoId_fkey" FOREIGN KEY ("trabajoId") REFERENCES "Trabajo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TemaToTrabajo" ADD CONSTRAINT "_TemaToTrabajo_A_fkey" FOREIGN KEY ("A") REFERENCES "Tema"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TemaToTrabajo" ADD CONSTRAINT "_TemaToTrabajo_B_fkey" FOREIGN KEY ("B") REFERENCES "Trabajo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Solicitud" ADD CONSTRAINT "Solicitud_contacto_requerido"
CHECK ("correo" IS NOT NULL OR "telefono" IS NOT NULL);