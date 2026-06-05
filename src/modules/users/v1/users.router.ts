import express from "express";
import { createUser, deleteUser, getUser, getUsers, updateUser } from "./users.controller";

const userRouter = express.Router();

userRouter.get('/', getUsers)
userRouter.get('/:id', getUser)
userRouter.post('/', createUser)
userRouter.patch('/:id', updateUser)
userRouter.delete('/:id', deleteUser)

export {
    userRouter
}