import { Request, NextFunction, Response } from "express";
import jwt from "jsonwebtoken"
import { loginUserSchema, registerUserSchema } from "./auth.validation";
import { userModel } from "./auth.model";

export const validateNewUser = (req: Request, res: Response, next: NextFunction)=>{
    try{
        const{error} = registerUserSchema.validate(req.body)
        if(error){
            return res.status(422).json({success: false, message: "Invalid body", error})
        }
        return next()
    }
    catch(err){

    }
}

export const valiateLoginUser = (req: Request, res: Response, next: NextFunction)=>{
    try{
        const{error} = loginUserSchema.validate(req.body);
        if(error){
            return res.status(422).json({success: false, message: "Invalid body", error})
        }
        return next()
    }
    catch(err){

    }
}

export const validateAccess  = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const cookie = req.cookies
        const token = cookie["x-id-key"] 

        if(!token){
            return res.status(401).json({
                success: false,
                message: "No credentials"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string )
        
        if(!decoded){
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const decoded_payload = decoded as Record<string, any>
        const id = decoded_payload.id
        const isAser = await userModel.findById(id)
        if(!isAser){
            return res.status(401).json({
                success: false,
                message: "Not a valid user"
            })
        }

        req.id = id
        return next()
    }
    catch(err){
        console.log(err)
        return res.status(500).json({
            success: false,
            message: "Server error"
        })
    }
}