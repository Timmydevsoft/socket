import {ObjectId} from "mongoose"
import { conversationModel, messageModel } from "./chat.model"
interface MessageType {
    message: string,
    senderId: ObjectId,
    receiverId: ObjectId,
}



export default class ChatService{
    static async sendMessage(message: MessageType){
        const res = {
            success: true,
            message: "",
            status: 201 
        }
        try{
            const conversation = await conversationModel.findOne({participans: {
                $all:[message.senderId, message.receiverId]
            }})

            const newMessage = new messageModel({senderId: message.senderId, receiverId: message.receiverId, message: message.message})

            if(!conversation){
                const newConverSation = new conversationModel({paratipants: [message.senderId, message.receiverId], messages: [message.message]})
                await newConverSation.save()
                await newMessage.save()
                res.message = "successfull"
                return res
            }

             await conversationModel.findByIdAndUpdate(conversation._id, {
                $set:{
                    messages:[...conversation.messages, newMessage._id]
                }
             })
             await newMessage.save()
             res.message = "successfull"
                return res

        }
        catch(err){
            res.message = "Error saving message"
            res.success = false
            res.status = 500
                return res
        }
    }

    static async getMessages({senderId, userTochatId}: {senderId: ObjectId, userTochatId: ObjectId}){
        const res = {
            success: true,
            message: "",
            status: 201,
            messages: [] as Record<string, any>[]
        }
        try{
            const conversation = await conversationModel.findOne({participants: {
                $all:[senderId, userTochatId]
            } }).populate("messages").lean()

            if(!conversation){
                res.status = 404
                res.message = "No message found"
                res.success= false
                return  res
            }
            res.status = 200
            res.messages = conversation.messages
            res.message = "successful"
            return res
            
        }
        catch(err){
            // console.log(err)
            res.status = 500
            res.message = "failed"
            return res
        }

    }
}