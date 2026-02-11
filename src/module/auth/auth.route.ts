import express from "express"
import AuthController from "./auth.controller"
import { validateNewUser, valiateLoginUser, validateAccess} from "./auth.middleware"
const {createUser, logInUser, getUserProfile} = AuthController

const authRouter = express.Router()
authRouter.post("/create-user", validateNewUser ,createUser)
authRouter.post("/login", valiateLoginUser , logInUser)
authRouter.get("/profile", validateAccess, getUserProfile)
export default authRouter
