import type { User } from "../../../prisma/generated/prisma/client"

import { Role } from "../../../prisma/generated/prisma/client"

import { UserScalarFieldEnum } from "../../../prisma/generated/prisma/internal/prismaNamespace"
import { z } from 'zod'

const UserFields = UserScalarFieldEnum

const UserValidation = z.object({
    [UserFields.name]: z.string().min(1, "Name at least 1 charactes"),
    [UserFields.email]: z.email("Invalid Email"),
    [UserFields.password]: z.string().min(8, "Password must be at least 8 characters long"),
    passwordConfirmation: z.string().min(8, "Password confirmation must be at least 8 characters long"),
    [UserFields.role]: z.enum([Role.ADMIN, Role.STAFF]).default(Role.STAFF),
}).refine((data) => data.password === data.passwordConfirmation, {
    message: "Passwords do not match",
    path: ["passwordConfirmation"],
});

const CreateUserValidation = UserValidation;  
type CreateUserPayload = z.infer<typeof CreateUserValidation>;

// prevent update on email & password
// name and role optional
const UpdateUserValidation = UserValidation.omit({ email: true, password: true }).partial();  
type UpdateUserPayload = z.infer<typeof UpdateUserValidation>;

const filterUserAllowed = UserValidation.omit({password: true, passwordConfirmation: true}).partial().extend({
  search: z.string().optional(),
  [UserFields.id]: z.uuid().optional()
});  
type FilterUserPayload = z.infer<typeof filterUserAllowed>;

const sortingUser = UserValidation.omit({password: true}).partial().extend({ 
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