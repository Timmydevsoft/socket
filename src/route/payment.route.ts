import express from "express"

const paymentRoute = express.Router()
paymentRoute.route("/payment").post(()=>{})

export default paymentRoute