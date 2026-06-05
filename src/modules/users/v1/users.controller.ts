import { Request, Response } from "express";
import type { User } from "../../../../prisma/generated/prisma/client"
import { IdValidation } from "../../../helper"

import { CreateUserServicePayload, CreateUserValidation, FilterUserPayload, SortingUserPayload, UpdateUserServicePayload, UpdateUserValidation } from "../users.model"
import { UserService } from "../users.services"

const userService: UserService = new UserService();

const getUsers = async (req: Request, res: Response) => {

    const filters: FilterUserPayload = req?.body?.filters ?? {}
    const sorting: SortingUserPayload = req?.body?.sorting ?? {sortBy: "createdAt", direction: "desc"}
    const response = await userService.list(filters, sorting)

    return res.status(200).json(response)
};

const getUser = async (req: Request, res: Response): Promise<User[] | null> => {
    const id = req.params.id as string
    const validateId = await IdValidation.safeParseAsync(id)
    if (!validateId.success) {
        throw new Error(validateId.error.issues.map((x) => x.message).join("\n"))
    }

    const response = await userService.list({id: id})
    return response
};

const createUser = async (req: Request, res: Response): Promise<User | null> => {
    const payload: CreateUserServicePayload = req.body
    const validate = await CreateUserValidation.safeParseAsync(payload)
    if (!validate.success) {
        throw new Error(validate.error.issues.map((x) => x.message).join("\n"))
    }
    const response = await userService.create(payload)
    return response
};

const updateUser = async (req: Request, res: Response): Promise<User | null> => {
    const payload: UpdateUserServicePayload = req.body
    const id = req.params.id as string

    const validate = await UpdateUserValidation.safeParseAsync(payload)
    if (!validate.success) {
        throw new Error(validate.error.issues.map((x) => x.message).join("\n"))
    }
    const response = await userService.update(payload, id)
    return response
};

const deleteUser = async (req: Request, res: Response): Promise<void> => {
    const id = req.params.id as string
    const validateId = await IdValidation.safeParseAsync(id)
    if (!validateId.success) {
        throw new Error(validateId.error.issues.map((x) => x.message).join("\n"))
    }

    await userService.delete(id)
};

export {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
}