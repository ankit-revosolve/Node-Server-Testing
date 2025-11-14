const User = require("../models/User")
const {hashPassword, comparePassword} = require("../utils/hash")
const {signToken} = require("../utils/jwt")

const registerUser = async (req,res)=>{
    const {email, password } = req.body
    const hashedPass = await hashPassword(password)
    const user = await User.create({email,password: hashedPass})
    res.json({user}).status(200)
}

const loginUser = async (req,res)=>{
    const {email,password} = req.body
    const user = await User.findOne({email})

    if(!user) return res.send({mesage:"No user found",sucess:fale}).status(400)

    const comparedPass = await comparePassword(password,user.password)
    if(!comparedPass) return res.send({message:"Password is not correct"}).status(400)

    const token = await signToken(email)
    res.json({token}).status(200);
}

module.exports = {registerUser, loginUser}