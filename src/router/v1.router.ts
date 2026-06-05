import express from "express"
import { userRouter } from "../modules/users/v1/users.router"
import { bankAccountRouter } from "../modules/bank_accounts/v1/bank_accounts.router"

const v1Router = express.Router()

v1Router.use('/users', userRouter)
v1Router.use('/bank-accounts',bankAccountRouter)

export {
    v1Router
}