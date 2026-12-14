import pool from "../config/db";
import jwt from "jsonwebtoken";


export const protect = async(req, res, next) => {
    try {
      const token = req.cookies.token;

      if(!token){
        return res.status(400).json({message:"Invalid token"})
      }

      const verify = jwt.verify(token, process.env.JWT_SCERET);

      const result = await pool.query(
        "Select id, username, email, role from users where id=$1",
        [verify.id]
      );

      if(result.rows.length === 0){
        res.status(400).json({message: "No vlaid users found"})
      }

      req.users = result.rows[0];

      next();

    } catch (error) {
      console.log("Error while protecting the authentication",error);
      return res.status(500).json({
        message: "Internal server error while protecting your authentication."
      })

    }
}