import { Request, Response } from "express";
import type { BankAccount } from "../../../../prisma/generated/prisma/client"
import { IdValidation } from "../../../helper"

import { CreateBankAccountServicePayload, BankAccountValidation, FilterBankAccountPayload, SortingBankAccountPayload, UpdateBankAccountServicePayload } from "../bank_accounts.model"
import { BankAccountService } from "../bank_accounts.services"

const userService: BankAccountService = new BankAccountService();

const getBankAccounts = async (req: Request, res: Response) => {

    const filters: FilterBankAccountPayload = req?.body?.filters ?? {}
    const sorting: SortingBankAccountPayload = req?.body?.sorting ?? {sortBy: "createdAt", direction: "desc"}
    console.log(sorting)

    const response = await userService.list(filters, sorting)

    return res.status(200).json(response)
};

const getBankAccount = async (req: Request, res: Response): Promise<BankAccount[] | null> => {
    const id = req.params.id as string
    const validateId = await IdValidation.safeParseAsync(id)
    if (!validateId.success) {
        throw new Error(validateId.error.issues.map((x) => x.message).join("\n"))
    }

    const response = await userService.list({id: id})
    return response
};

const createBankAccount = async (req: Request, res: Response): Promise<BankAccount | null> => {
    const payload: CreateBankAccountServicePayload = req.body
    const validate = await BankAccountValidation.safeParseAsync(payload)
    if (!validate.success) {
        throw new Error(validate.error.issues.map((x) => x.message).join("\n"))
    }
    const response = await userService.create(payload)
    return response
};

const updateBankAccount = async (req: Request, res: Response): Promise<BankAccount | null> => {
    const payload: UpdateBankAccountServicePayload = req.body
    const id = req.params.id as string

    const validate = await BankAccountValidation.safeParseAsync(payload)
    if (!validate.success) {
        throw new Error(validate.error.issues.map((x) => x.message).join("\n"))
    }
    const response = await userService.update(payload, id)
    return response
};

const deleteBankAccount = async (req: Request, res: Response): Promise<void> => {
    const id = req.params.id as string
    const validateId = await IdValidation.safeParseAsync(id)
    if (!validateId.success) {
        throw new Error(validateId.error.issues.map((x) => x.message).join("\n"))
    }

    await userService.delete(id)
};

export {
    getBankAccounts,
    getBankAccount,
    createBankAccount,
    updateBankAccount,
    deleteBankAccount
}