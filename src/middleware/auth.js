const {verifyToken} = require("../utils/jwt")

const authMiddleware = async (req,res,next)=>{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) return res.send({message:"no token is provided"}).status(401);

    try {
        const decoded = await verifyToken(token);
        req.user = decoded.email;
        next();
    } catch (error) {
        res.send({message:"Invalid Token"}).status(401)
    }
}

module.exports = authMiddleware