import { CreateUserPayload, FilterUserPayload, SortingUserPayload, UpdateUserPayload, User } from './users.model'
import { prismaClient } from "../../config/db"

class UserRepository{
    private users: User[] = [];

    constructor(){}

    getUsers(filters: FilterUserPayload, sorting: SortingUserPayload): Promise<User[] | null> {
        return prismaClient.user.findMany({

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

    createUser(payload: CreateUserPayload): Promise<User | null> {
        return prismaClient.user.create({
            data: payload
        }).then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Database query failed:", error);
            throw new Error("Internal Server Database Error");
        });
    }

    updateUser(payload: UpdateUserPayload, id: string): Promise<User | null> {
        return prismaClient.user.update({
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

    deleteUser(id: string): void {
        prismaClient.user.update({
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