import express from 'express'
import { Login, logout, Register } from '../controllers/user.js'
const userrouter = express.Router()

userrouter.route("/register").post(Register)
userrouter.route("/login").post(Login)
userrouter.route("/logout").get(logout)

export default userrouter;