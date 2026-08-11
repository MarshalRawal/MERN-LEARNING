import jwt from "jsonwebtoken";
export default function protectRoute(req,res,next) {
    try{
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message:"Action denied no Token provided"});
    };
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
    }
    catch(error){
        res.status(400).json({message:"Invalid or Expired Token"});
    }

}