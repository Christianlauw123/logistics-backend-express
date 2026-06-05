import type { User } from "../../../prisma/generated/prisma/client"

import { Role } from "../../../prisma/generated/prisma/client"

import { UserScalarFieldEnum } from "../../../prisma/generated/prisma/internal/prismaNamespace"
import { z } from 'zod'

const UserFields = UserScalarFieldEnum

const UserValidation = z.object({
    [UserFields.name]: z.string().min(1, "Nama minimal 1 karakter"),
    [UserFields.email]: z.email("Email invalid"),
    [UserFields.password]: z.string().min(8, "Password minimal 8 karakter"),
    passwordConfirmation: z.string().min(8, "Password konfirmasi minimal 8 karakter"),
    [UserFields.role]: z.enum([Role.ADMIN, Role.STAFF]).default(Role.STAFF),
});

const CreateUserValidation = UserValidation.refine((data) => data.password === data.passwordConfirmation, {
    message: "Password confirmation tidak match",
    path: ["passwordConfirmation"],
});

// Global Validation
// prevent update on email & password
// name and role optional
const UpdateUserValidation = UserValidation.omit({ email: true, password: true, passwordConfirmation: true}).partial();

// update password
const UpdateUserPasswordValidation = UserValidation.pick({ password: true, passwordConfirmation: true }).refine((data) => data.password === data.passwordConfirmation, {
    message: "Password confirmation tidak match",
    path: ["passwordConfirmation"],
}).transform((data) => {
    const { passwordConfirmation, ...rest } = data;
    return rest;
});  

// Services
type CreateUserServicePayload = z.infer<typeof CreateUserValidation>;
type UpdateUserServicePayload = z.infer<typeof UpdateUserValidation>;
type UpdateUserPasswordServicePayload = z.infer<typeof UpdateUserPasswordValidation>;

// Repository
const CreateUserRepositoryValidation = UserValidation.omit({ passwordConfirmation: true});  
type CreateUserRepositoryPayload = z.infer<typeof CreateUserRepositoryValidation>;
type UpdateUserRepositoryPayload = z.infer<typeof UpdateUserValidation>;
type UpdateUserPasswordRepositoryPayload = z.infer<typeof UpdateUserPasswordValidation>;


// Filter + Sorting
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
    CreateUserValidation,
    UpdateUserValidation,
    CreateUserServicePayload,
    UpdateUserServicePayload,
    UpdateUserPasswordServicePayload,
    CreateUserRepositoryPayload,
    UpdateUserRepositoryPayload,
    UpdateUserPasswordRepositoryPayload,
    FilterUserPayload,
    SortingUserPayload
}