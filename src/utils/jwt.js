const jwt = require("jsonwebtoken")

const signToken = async (id) => jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"2h"})

const verifyToken = async (token) => jwt.verify(token, process.env.JWT_SECRET)

module.exports = {signToken, verifyToken};