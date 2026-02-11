import express from "express"
import ChatController from "./chat.controller"
import { validateAccess } from "../auth/auth.middleware"
import { validateIncomingMessage } from "./chat.middleware"
const{sendMessage, getMessages} = ChatController


const chatRouter = express.Router()
chatRouter.post("/send-message/:receiverId" , validateAccess, validateIncomingMessage,sendMessage)
chatRouter.get("/send-message/:receiverId" , validateAccess, getMessages)

export default chatRouter

