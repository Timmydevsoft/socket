import express from "express"
import CallCotroller from "./call.controller"

const callRouter = express.Router()
const{getToken, getRoomId} = CallCotroller
callRouter.post('/get-token', getToken)
callRouter.post("/get-room-id", getRoomId)

export default callRouter
