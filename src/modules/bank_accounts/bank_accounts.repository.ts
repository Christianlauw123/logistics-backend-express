import { CreateBankAccountRepositoryPayload, FilterBankAccountPayload, SortingBankAccountPayload, UpdateBankAccountRepositoryPayload, BankAccount } from './bank_accounts.model'
import { prismaClient } from "../../config/db"
import { Role } from '../../../prisma/generated/prisma/enums';

class BankAccountRepository{
    constructor(){}

    async getBankAccounts(filters?: FilterBankAccountPayload, sorting?: SortingBankAccountPayload): Promise<BankAccount[] | null> {
        let orFilter = []
        let andFilter = []

        // if filter by id, reset all filter
        if (filters?.id){
            andFilter = []
            orFilter = []
            andFilter.push({ id: { equals: filters?.id } })
        }

        if (filters?.search){
            orFilter.push({ accountIdentifierNumber: { contains: filters?.search, mode: "insensitive" } })
            orFilter.push({ accountName: { contains: filters?.search, mode: "insensitive" } })
            orFilter.push({ accountNumber: { contains: filters?.search, mode: "insensitive" } })
            orFilter.push({ bankName: { contains: filters?.search, mode: "insensitive" } })
        }
        
        // Show non-deleted
        andFilter.push({ deletedAt: null })

        let whereClause: any = {}
        if (orFilter.length > 0)
            whereClause.OR = orFilter
        
        if (andFilter.length > 0)
            whereClause.AND = andFilter

        return await prismaClient.bankAccount.findMany({
            where: whereClause,
            orderBy: { [sorting?.sortBy as string]: sorting?.direction as string },
            take: 3,
            skip: 0,
        })
        .then((response) => {
            // If the database returns an empty array, handle it or return the data
            if (response.length === 0) {
                return null;
            }
            return response; // This data travels down to your Service layer
        })
        .catch((error) => {
            console.error("Database query failed:", error);
            throw new Error("Internal Server Database Error");
        });
    }

    async createBankAccount(payload: CreateBankAccountRepositoryPayload): Promise<BankAccount | null> {
        return await prismaClient.bankAccount.create({
            data: payload
        }).then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Database query failed:", error);
            throw new Error("Internal Server Database Error");
        });
    }

    async updateBankAccount(payload: UpdateBankAccountRepositoryPayload, id: string): Promise<BankAccount | null> {
        return await prismaClient.bankAccount.update({
            where: { id: id },
            data: payload
        }).then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Database query failed:", error);
            throw new Error("Internal Server Database Error");
        });
    }

    async deleteBankAccount(id: string): Promise<void> {
        await prismaClient.bankAccount.update({
            where: { id: id },
            data: {
                deletedAt: new Date()
            }
        }).then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Database query failed:", error);
            throw new Error("Internal Server Database Error");
        });
    }

    // custom function
    async getBankAccountById(id: string): Promise<BankAccount[] | null> {
        const findBankAccount = await this.getBankAccounts({id: id})
        return findBankAccount
    }

    async getBankAccountByAccountIdentifierNumber(accountIdentifierNumber: string): Promise<BankAccount[] | null> {
        const findBankAccount = await this.getBankAccounts({accountIdentifierNumber: accountIdentifierNumber})
        return findBankAccount
    }
}

export {
    BankAccountRepository
}