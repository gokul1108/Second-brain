import type { NextFunction,Request,Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./config.js";
export const userMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const header= req.headers["authorization"];
    if (!header) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(header as string, JWT_SECRET);
    if(!decoded){
        return res.status(401).json({ message: "Invalid token" });
    }
    
    req.userId = (decoded as jwt.JwtPayload).id;
    next();
};