-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'STAFF');

-- CreateEnum
CREATE TYPE "TransactionStatus" AS ENUM ('SUBMITTED', 'APPROVED', 'DONE', 'CANCELLED', 'REJECTED');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" TEXT NOT NULL,
    "name" TEXT,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bank_accounts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "bank_name" TEXT,
    "account_identifier_number" TEXT NOT NULL,
    "account_number" TEXT,
    "account_name" TEXT,

    CONSTRAINT "bank_accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cities" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,

    CONSTRAINT "cities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "customers" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "address" TEXT,

    CONSTRAINT "customers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "districts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,

    CONSTRAINT "districts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sub_districts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "district_id" UUID NOT NULL,

    CONSTRAINT "sub_districts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transactions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "trip_price_amount" TEXT,
    "vehicle_plate" TEXT,
    "vehicle_type" TEXT,
    "vehicle_capacity" DECIMAL(8,2),
    "transaction_capacity" DECIMAL(8,2),
    "transaction_items" TEXT,
    "origin_district" TEXT,
    "destination_district" TEXT,
    "bank_account_num" TEXT,
    "do_number" TEXT,
    "do_date" DATE,
    "do_actual_date" DATE,
    "dest_address" TEXT,
    "customer_name" TEXT,
    "note" TEXT NOT NULL,
    "status" "TransactionStatus" NOT NULL,
    "user_id" UUID NOT NULL,
    "customer_id" UUID NOT NULL,
    "trip_price_id" UUID NOT NULL,
    "origin_sub_district_id" UUID NOT NULL,
    "dest_sub_district_id" UUID NOT NULL,
    "vehicle_id" UUID NOT NULL,
    "bank_account_id" UUID NOT NULL,

    CONSTRAINT "transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transaction_details" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "amount" DECIMAL(8,2) NOT NULL,
    "note" TEXT,
    "purpose" TEXT,
    "status" "TransactionStatus" NOT NULL,
    "transaction_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,

    CONSTRAINT "transaction_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_prices" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "base_price" DECIMAL(8,2) NOT NULL,
    "customer_id" UUID NOT NULL,
    "origin_sub_district_id" UUID NOT NULL,
    "dest_sub_district_id" UUID NOT NULL,

    CONSTRAINT "trip_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vehicles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT,
    "plate_number" TEXT NOT NULL,
    "type" TEXT,
    "capacity" DECIMAL(8,2),
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "vehicles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "bank_accounts_name_key" ON "bank_accounts"("name");

-- CreateIndex
CREATE INDEX "sub_districts_district_id_idx" ON "sub_districts"("district_id");

-- CreateIndex
CREATE INDEX "transactions_user_id_idx" ON "transactions"("user_id");

-- CreateIndex
CREATE INDEX "transactions_customer_id_idx" ON "transactions"("customer_id");

-- CreateIndex
CREATE INDEX "transactions_trip_price_id_idx" ON "transactions"("trip_price_id");

-- CreateIndex
CREATE INDEX "transactions_vehicle_id_idx" ON "transactions"("vehicle_id");

-- CreateIndex
CREATE INDEX "transactions_bank_account_id_idx" ON "transactions"("bank_account_id");

-- CreateIndex
CREATE INDEX "transactions_origin_sub_district_id_idx" ON "transactions"("origin_sub_district_id");

-- CreateIndex
CREATE INDEX "transactions_dest_sub_district_id_idx" ON "transactions"("dest_sub_district_id");

-- CreateIndex
CREATE INDEX "transaction_details_user_id_idx" ON "transaction_details"("user_id");

-- CreateIndex
CREATE INDEX "transaction_details_transaction_id_idx" ON "transaction_details"("transaction_id");

-- CreateIndex
CREATE INDEX "trip_prices_customer_id_idx" ON "trip_prices"("customer_id");

-- CreateIndex
CREATE INDEX "trip_prices_origin_sub_district_id_idx" ON "trip_prices"("origin_sub_district_id");

-- CreateIndex
CREATE INDEX "trip_prices_dest_sub_district_id_idx" ON "trip_prices"("dest_sub_district_id");

-- AddForeignKey
ALTER TABLE "sub_districts" ADD CONSTRAINT "sub_districts_district_id_fkey" FOREIGN KEY ("district_id") REFERENCES "districts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "customers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_trip_price_id_fkey" FOREIGN KEY ("trip_price_id") REFERENCES "trip_prices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_vehicle_id_fkey" FOREIGN KEY ("vehicle_id") REFERENCES "vehicles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_bank_account_id_fkey" FOREIGN KEY ("bank_account_id") REFERENCES "bank_accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_origin_sub_district_id_fkey" FOREIGN KEY ("origin_sub_district_id") REFERENCES "sub_districts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_dest_sub_district_id_fkey" FOREIGN KEY ("dest_sub_district_id") REFERENCES "sub_districts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transaction_details" ADD CONSTRAINT "transaction_details_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transaction_details" ADD CONSTRAINT "transaction_details_transaction_id_fkey" FOREIGN KEY ("transaction_id") REFERENCES "transactions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_prices" ADD CONSTRAINT "trip_prices_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "customers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_prices" ADD CONSTRAINT "trip_prices_origin_sub_district_id_fkey" FOREIGN KEY ("origin_sub_district_id") REFERENCES "sub_districts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_prices" ADD CONSTRAINT "trip_prices_dest_sub_district_id_fkey" FOREIGN KEY ("dest_sub_district_id") REFERENCES "sub_districts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
