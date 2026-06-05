/*
  Warnings:

  - You are about to drop the column `name` on the `bank_accounts` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[account_identifier_number]` on the table `bank_accounts` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "bank_accounts_name_key";

-- AlterTable
ALTER TABLE "bank_accounts" DROP COLUMN "name";

-- CreateIndex
CREATE UNIQUE INDEX "bank_accounts_account_identifier_number_key" ON "bank_accounts"("account_identifier_number");
