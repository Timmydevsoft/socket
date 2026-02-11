import { Request, Response } from "express"
import AuthService from "./auth.service"


export default class AuthController {
    static async createUser(req: Request, res: Response) {
        const { first_name, email, last_name, password } = req.body
        const saveNewUser = await AuthService.createUser({ first_name, last_name, email, password })
        if (!saveNewUser.success) {
            return res.status(500).json({
                success: false,
                status: saveNewUser.status,
                data: saveNewUser.data
            })
        }
        return res.status(201).json({
            success: true,
            message: "user created successfully"
        })
    }

    static async logInUser(req: Request, res: Response) {
        const { email, password } = req.body
        const login = await AuthService.loginUser({ email, password })
        if (!login.success) {
            return res.status(login.status).json({
                httpOnly: true,
                secure: false /*true for production*/ /*process.env.ENVIRONMENT === 'PRODUCTION'*/,
                sameSite: "lax"/*'none' for prod*/,
                maxAge: 2 * 24 * 60 * 60 * 1000,
                path: "/"
            })
        }
        return res.status(200).cookie("x-id-key", login.data.token,).json({
            success: true, message: "Login successfully", data: login.data.user
        })

    }

    static async getUserProfile(req: Request, res: Response) {
        const userId = req.id as string
        try {
            const userProfileRes = await AuthService.getUserProfile(userId)
            return res.status(userProfileRes.status).json(userProfileRes)
        }
        catch (err) {
            return res.status(500).json({message: "Server error"})
        }

    }

}