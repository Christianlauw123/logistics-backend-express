import { CreateUserPayload, FilterUserPayload, SortingUserPayload, UpdateUserPayload, User } from './users.model'
import { prismaClient } from "../../config/db"
import { Role } from '../../../prisma/generated/prisma/enums';

class UserRepository{
    private users: User[] = [];

    constructor(){}

    async getUsers(filters?: FilterUserPayload, sorting?: SortingUserPayload): Promise<User[] | null> {
        let orFilter = []
        let andFilter = []

        if (filters?.search){
            orFilter.push({ email: { contains: filters?.search, mode: "insensitive" } })
            orFilter.push({ name: { contains: filters?.search, mode: "insensitive" } })
            orFilter.push({ role: { contains: filters?.search, mode: "insensitive" } })
        }

        if (filters?.role){
            andFilter.push({ role: { equals: filters?.role as Role } })
        }
        // Show non-deleted
        andFilter.push({ deletedAt: null })

        let whereClause: any = {}
        if (orFilter.length > 0)
            whereClause.OR = orFilter
        
        if (andFilter.length > 0)
            whereClause.AND = andFilter

        return await prismaClient.user.findMany({
            where: whereClause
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

    async createUser(payload: CreateUserPayload): Promise<User | null> {
        return await prismaClient.user.create({
            data: payload
        }).then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Database query failed:", error);
            throw new Error("Internal Server Database Error");
        });
    }

    async updateUser(payload: UpdateUserPayload, id: string): Promise<User | null> {
        return await prismaClient.user.update({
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

    async deleteUser(id: string): Promise<void> {
        await prismaClient.user.update({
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
}

export {
    UserRepository
}