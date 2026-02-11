import Joi from "joi";

export const incomingMessageSchema = Joi.object({
    message: Joi.string().required()
})