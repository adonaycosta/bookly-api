/*
  Warnings:

  - You are about to drop the column `updatedAt` on the `appointments` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "appointments" DROP COLUMN "updatedAt",
ADD COLUMN     "updated_at" TIMESTAMP(3);
