import { Request, NextFunction, Response } from "express";
import { incomingMessageSchema } from "./chat.validation";
export const validateIncomingMessage = (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = incomingMessageSchema.validate(req.body)
        if (error) {
            return res.status(422).json({ message: "Bad input", error })
        }
        return next()
    }
    catch (err) {
        return res.status(500).json({message: "something went wrong"})
    }
}