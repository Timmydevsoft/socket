import Joi from "joi"
export const registerUserSchema = Joi.object({
    first_name: Joi.string().required(),
    last_name: Joi.string().required(),
    password: Joi.string().required(),
    email: Joi.string().email().required()
})

export const loginUserSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
})