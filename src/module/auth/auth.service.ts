import { userModel } from "./auth.model"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

interface NewUserData {
    email: string,
    first_name: string,
    last_name: string,
    password: string
}

interface LoginUserProp{
    email: string,
password: string,
}



export default class AuthService {
    static async createUser(newUser: NewUserData) {
        const{password} = newUser
        const hanshedPassWord = bcrypt.hashSync(password, 10)
        try {
            const isAuser = await userModel.findOne({email: newUser.email}).lean()
            if(isAuser){
                return{
                    success: false,
                    status: 400,
                    data: {
                        message: "Email already taken"
                    }
                }
            }
            const user = new userModel({...newUser, password: hanshedPassWord})
            const res = await user.save();
            return {
                success: true,
                status: 201,
                data: res
            }
        }
        catch (err: any) {
            return {
                success: false,
                status: 500,
                data: {
                    message: err.message
                }
            }
        }
    }

    static async loginUser(body: LoginUserProp){
        try{
            const user = await userModel.findOne({email: body.email}).lean()
            if(!user){
                return {
                    success: false, 
                    status: 404,
                    data:{
                        message: "User not found"
                    }
                }
            }
            const isValidUser = bcrypt.compareSync(body.password, user.password);
            if(!isValidUser){
                return {
                    success: false, 
                    status: 401,
                    data:{
                        message: "Invalid password"
                    }
                }
            }
            const token =  jwt.sign({id: user._id}, process.env.JWT_SECRET as string, {expiresIn: "1d"} )
            return{
                success: true, 
                    status: 200,
                    data:{
                        token,
                        user
                    }
            }
            
        }
        catch(err: any){
            return{
                success: false, 
                    status: 500,
                    data:{
                        message: err.message
                    }
            }
        }
    }

    static async getUserProfile(id: string){
        const res = {
            success: true,
            message: "",
            status: 200,
            profile: {}
        }
        try{
            const user = await userModel.findById(id)
            if(!user){
                res.status =(404)
                res.success = false
                res.message = "User not found"
                return res
            }

            res.message = "User profile fetched successfully"
            res.profile = user
            return res

        }
        catch(err){
            res.success = false
            res.message= "failed"
            res.status =500
            return res
        }
    }
}