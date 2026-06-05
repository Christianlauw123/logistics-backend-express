import { CreateUserRepositoryPayload, FilterUserPayload, SortingUserPayload, UpdateUserRepositoryPayload, User } from './users.model'
import { prismaClient } from "../../config/db"
import { Role } from '../../../prisma/generated/prisma/enums';

class UserRepository{
    constructor(){}

    async getUsers(filters?: FilterUserPayload, sorting?: SortingUserPayload): Promise<User[] | null> {
        let orFilter = []
        let andFilter = []

        if (filters?.role){
            andFilter.push({ role: { equals: filters?.role as Role } })
        }

        if (filters?.email){
            andFilter.push({ email: { equals: filters?.email } })
        }

        if (filters?.search){
            orFilter.push({ email: { contains: filters?.search, mode: "insensitive" } })
            orFilter.push({ name: { contains: filters?.search, mode: "insensitive" } })
            orFilter.push({ role: { contains: filters?.search, mode: "insensitive" } })
        }

        // if filter by id, reset all filter
        if (filters?.id){
            andFilter = []
            orFilter = []
            andFilter.push({ id: { equals: filters?.id } })
        }

        // Show non-deleted
        andFilter.push({ deletedAt: null })

        let whereClause: any = {}
        if (orFilter.length > 0)
            whereClause.OR = orFilter
        
        if (andFilter.length > 0)
            whereClause.AND = andFilter

        return await prismaClient.user.findMany({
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

    async createUser(payload: CreateUserRepositoryPayload): Promise<User | null> {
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

    async updateUser(payload: UpdateUserRepositoryPayload, id: string): Promise<User | null> {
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

    // custom function
    async getUserById(id: string): Promise<User[] | null> {
        const findUser = await this.getUsers({id: id})
        return findUser
    }

    async getUserByEmail(email: string): Promise<User[] | null> {
        const findUser = await this.getUsers({email: email})
        return findUser
    }
}

export {
    UserRepository
}