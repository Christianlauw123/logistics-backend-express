import type { User } from "../../../prisma/generated/prisma/client"

import { Role } from "../../../prisma/generated/prisma/client"

import { UserScalarFieldEnum } from "../../../prisma/generated/prisma/internal/prismaNamespace"
import { z } from 'zod'
import { UserRepository } from "./users.repository"

const UserFields = UserScalarFieldEnum

const CreateUserValidation = z.object({
    [UserFields.name]: z.string().min(1, "Name at least 1 charactes"),
    [UserFields.email]: z.email("Invalid Email"),
    [UserFields.password]: z.string().min(8, "Password must be at least 8 characters long"),
    passwordConfirmation: z.string(),
    [UserFields.role]: z.enum([Role.ADMIN, Role.STAFF]).default(Role.STAFF),
})
type CreateUserPayload = z.infer<typeof CreateUserValidation>;

// prevent update on email & password
// name and role optional
const UpdateUserValidation = CreateUserValidation.omit({ email: true, password: true }).partial();  
type UpdateUserPayload = z.infer<typeof UpdateUserValidation>;

const filterUserAllowed = CreateUserValidation.omit({password: true}).partial();  
type FilterUserPayload = z.infer<typeof filterUserAllowed>;

const sortingUser = CreateUserValidation.omit({password: true}).partial().extend({ 
    sortBy: z.enum(["name", "email", "role", "createdAt", "updatedAt", "deletedAt"]).default("createdAt"),
    direction: z.enum(["asc", "desc"]).default("desc")
});;  

type SortingUserPayload = z.infer<typeof sortingUser>;
export {
    User,
    CreateUserPayload,
    UpdateUserPayload,
    FilterUserPayload,
    SortingUserPayload
}