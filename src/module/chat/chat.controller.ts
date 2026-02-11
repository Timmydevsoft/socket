import { Request, Response } from "express"
import ChatService from "./chat.service"
import { ObjectId } from "mongoose"

export default class ChatController {
    static async sendMessage(req: Request, res: Response) {
        try {
            const senderId = req.id
            const receiverId = req.params.receiverId
            const message = { message: req.body.message, senderId, receiverId } as unknown
            const chat = await ChatService.sendMessage(message as { message: string, senderId: ObjectId, receiverId: ObjectId })
            return res.status(chat.status).json({ message: chat.message, success: chat.status })
        }
        catch (err) {

        }
    }

    static async getMessages(req: Request, res: Response) {
        try {
            const senderId = req.id as unknown
            const receiverId = req.params.receiverId as unknown
            const messagesRes = await ChatService.getMessages({ senderId: senderId as ObjectId, userTochatId: receiverId as ObjectId })

            return res.status(messagesRes?.status).json(messagesRes)
        }
        catch (err) {

        }
    }
}