const { register, login } = require("./auth.service")
const { registerSchema, loginSchema } = require("./auth.schema")

const registerController = async (req, res, next) => {
  try {
    const body = registerSchema.parse(req.body)
    const result = await register(body)
    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

const loginController = async (req, res, next) => {
  try {
    const body = loginSchema.parse(req.body)
    const result = await login(body)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

module.exports = { registerController, loginController }
