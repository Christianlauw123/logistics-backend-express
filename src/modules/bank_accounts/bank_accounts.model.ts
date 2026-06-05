import type { BankAccount } from "../../../prisma/generated/prisma/client"


import { BankAccountScalarFieldEnum } from "../../../prisma/generated/prisma/internal/prismaNamespace"
import { z } from 'zod'

const BankAccountFields = BankAccountScalarFieldEnum

const BankAccountValidation = z.object({
    [BankAccountFields.accountIdentifierNumber]: z.string().min(1, "Kode unik akun minimal 1 karakter"),
    [BankAccountFields.accountName]:  z.string().min(1, "Nama Akun minimal 1 karakter").optional(),
    [BankAccountFields.accountNumber]: z.string().min(1, "Nomor Akun minimal 1 karakter").optional(),
    [BankAccountFields.bankName]: z.string().min(1, "Nama Bank minimal 1 karakter").optional(),
});

// Services
type CreateBankAccountServicePayload = z.infer<typeof BankAccountValidation>;
type UpdateBankAccountServicePayload = z.infer<typeof BankAccountValidation>;

// Repository
type CreateBankAccountRepositoryPayload = z.infer<typeof BankAccountValidation>;
type UpdateBankAccountRepositoryPayload = z.infer<typeof BankAccountValidation>;


// Filter + Sorting
const filterBankAccountAllowed = BankAccountValidation.partial().extend({
  search: z.string().optional(),
  [BankAccountFields.id]: z.uuid().optional()
});  
type FilterBankAccountPayload = z.infer<typeof filterBankAccountAllowed>;

const sortingBankAccount = BankAccountValidation.partial().extend({ 
    sortBy: z.enum(["accountIdentifierNumber", "createdAt", "updatedAt", "deletedAt"]).default("createdAt"),
    direction: z.enum(["asc", "desc"]).default("desc")
});;  

type SortingBankAccountPayload = z.infer<typeof sortingBankAccount>;
export {
    BankAccount,
    BankAccountValidation,
    CreateBankAccountServicePayload,
    UpdateBankAccountServicePayload,
    CreateBankAccountRepositoryPayload,
    UpdateBankAccountRepositoryPayload,
    FilterBankAccountPayload,
    SortingBankAccountPayload
}