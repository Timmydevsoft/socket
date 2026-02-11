import mongoose from "mongoose"

 const messageSchema = new mongoose.Schema({
    senderId:{type: mongoose.Schema.Types.ObjectId, ref: "user"},
    receiverId:{type: mongoose.Schema.Types.ObjectId, ref: "user"},
    message: {type: String, required: true}
}, {timestamps: true})

export const messageModel = mongoose.model("message", messageSchema)

const conversationSchema = new mongoose.Schema({
    participants:[
        {type: mongoose.Schema.Types.ObjectId, ref: "user"}
    ],
    messages:[
        {type: mongoose.Schema.Types.ObjectId, ref: "message", default:[]}
    ]
}, {timestamps: true})

export const conversationModel = mongoose.model("conversation", conversationSchema)
