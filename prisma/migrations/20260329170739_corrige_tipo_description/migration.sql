/*
  Warnings:

  - You are about to drop the column `descriptin` on the `task` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `task` DROP COLUMN `descriptin`,
    ADD COLUMN `description` VARCHAR(191) NULL;
