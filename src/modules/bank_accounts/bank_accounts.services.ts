import "dotenv/config"

import { CreateBankAccountServicePayload, FilterBankAccountPayload, SortingBankAccountPayload, UpdateBankAccountRepositoryPayload, UpdateBankAccountServicePayload, BankAccount } from "./bank_accounts.model";
import { BankAccountRepository } from "./bank_accounts.repository";

class BankAccountService{
    private bankRepository: BankAccountRepository;
    constructor(){
        this.bankRepository = new BankAccountRepository();
    }

    async list(filters?: FilterBankAccountPayload, sorting?: SortingBankAccountPayload): Promise<BankAccount[] | null>{
        const response = await this.bankRepository.getBankAccounts(filters, sorting)
        return response
    }

    async create(payload: CreateBankAccountServicePayload): Promise<BankAccount | null>{
        // Destruct Payload + hash password
        const { accountIdentifierNumber } = payload
        const findBankAccount: BankAccount[] | null = await this.bankRepository.getBankAccountByAccountIdentifierNumber(accountIdentifierNumber)

        // // if exists throw error
        if (findBankAccount && findBankAccount.length > 0) {
            throw new Error("akun bank sudah digunakan");
        }

        const response = await this.bankRepository.createBankAccount(payload)
        return response
    }

    async update(payload: UpdateBankAccountServicePayload, id: string): Promise<BankAccount | null>{        
        // Find target bank account by id
        const findBankAccountById: BankAccount[] | null = await this.bankRepository.getBankAccountById(id)
        if (!findBankAccountById || findBankAccountById.length === 0) {
            throw new Error("akun bank tidak ditemukan");
        }

        const updatePayload: UpdateBankAccountRepositoryPayload = payload

        const response = await this.bankRepository.updateBankAccount(updatePayload, id)
        return response
    }

    async delete(id: string): Promise<void>{
        // Find target bank account by id
        const findBankAccountById: BankAccount[] | null = await this.bankRepository.getBankAccountById(id)
        // // if exists throw error
        if (!findBankAccountById) {
            throw new Error("akun bank tidak ditemuka");
        }

        await this.bankRepository.deleteBankAccount(id)
    }
}

export {
    BankAccountService
}