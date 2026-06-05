import express from "express";
import { createBankAccount, deleteBankAccount, getBankAccount, getBankAccounts, updateBankAccount } from "./bank_accounts.controller";

const bankAccountRouter = express.Router();

bankAccountRouter.get('/', getBankAccounts)
bankAccountRouter.get('/:id', getBankAccount)
bankAccountRouter.post('/', createBankAccount)
bankAccountRouter.patch('/:id', updateBankAccount)
bankAccountRouter.delete('/:id', deleteBankAccount)

export {
    bankAccountRouter
}