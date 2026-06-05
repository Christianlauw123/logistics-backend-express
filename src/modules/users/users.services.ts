import "dotenv/config"

import { CreateUserRepositoryPayload, CreateUserServicePayload, CreateUserValidation, FilterUserPayload, SortingUserPayload, UpdateUserRepositoryPayload, UpdateUserServicePayload, UpdateUserValidation, User } from "./users.model";
import { UserRepository } from "./users.repository";

import bcrypt from 'bcrypt'
import { Role } from "../../../prisma/generated/prisma/enums";

class UserService{
    private userRepository: UserRepository;
    constructor(){
        this.userRepository = new UserRepository();
    }

    async list(filters?: FilterUserPayload, sorting?: SortingUserPayload): Promise<User[] | null>{
        const response = await this.userRepository.getUsers(filters, sorting)
        return response
    }

    async create(payload: CreateUserServicePayload): Promise<User | null>{
        // Destruct Payload + hash password
        const { email, ...data } = payload
        const findUser: User[] | null = await this.userRepository.getUserByEmail(email)

        // // if exists throw error
        if (findUser && findUser.length > 0) {
            throw new Error("User email telah digunakan");
        }

        // hashing password
        const hash= await this.hashPassword(data.password)
        const createPayload: CreateUserRepositoryPayload = {
            name: data.name,
            password: hash,
            role: data.role as Role,
            email: email,
        }

        const response = await this.userRepository.createUser(createPayload)
        return response
    }

    async update(payload: UpdateUserServicePayload, id: string): Promise<User | null>{        
        const { name, role } = payload
        // Find target user by id
        const findUserById: User[] | null = await this.userRepository.getUserById(id)
        if (!findUserById || findUserById.length === 0) {
            throw new Error("User target tidak ditemukan");
        }

        const updatePayload: UpdateUserRepositoryPayload = {
            name: name,
            role: role as Role,
        }

        const response = await this.userRepository.updateUser(updatePayload, id)
        return response
    }

    async delete(id: string): Promise<void>{
        // Find target user by id
        const findUserById: User[] | null = await this.userRepository.getUserById(id)
        // // if exists throw error
        if (!findUserById) {
            throw new Error("User target tidak ditemukan");
        }

        await this.userRepository.deleteUser(id)
    }


    private async hashPassword(password: string): Promise<string>{
        return await bcrypt.hash(password, parseInt(process.env.SALT_BCRYPT as string))
    }
}

export {
    UserService
}