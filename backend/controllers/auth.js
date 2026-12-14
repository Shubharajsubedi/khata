
import jwt from 'jsonwebtoken'
import pool from '../config/db.js';
import bcrypt from "bcryptjs"

const cookieOptions = {
    httpOnly : true,
    sameSite: 'Strict',
    maxAge: 30 * 24 * 60 * 60 * 1000
};

const generateToken = (id) => {
    return jwt.sign({id} ,
        process.env.JWT_SCERET,
        {expiresIn: "30d"}
    )
};


//register 

export const register = async (req, res) => {
  try {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: "Fill all the required fields.",
      });
    }

    // Check whether email already exists
    const userExists = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (userExists.rows.length > 0) {
      return res.status(409).json({
        message: "User already exists.",
      });
    }

    // Hash password before storing it
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new customer account
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, role`,
      [full_name, email, hashedPassword, "customer"]
    );

    const user = result.rows[0];

    // Generate login token
    const token = generateToken(user.id);

    res.cookie("token", token, cookieOptions);

    return res.status(201).json({
      message: "Registration successful.",
      users: user,
    });

  } catch (error) {
    console.log("Registration error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};



//login 

export const login = async(req,res) => {
    try {
        const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({message: "Enter your credientials."})
    }

    const check = await pool.query(
        "Select * from users where email=$1",
        [email]
    );

    if (check.rows.length === 0){
        return res.status(400).json({message: "Invalid user or register first."})
    }

    const user = check.rows[0];

    const verifypassword = await bcrypt.compare(password,user.password);

    if(!verifypassword){
        return res.status(401).json({
        message: "Incorrect password.",
      });
    }
    
    const token = generateToken(user.id);

    res.cookie("token",token , cookieOptions);
    
    return res.status(200).json({message:"logged in successful",
        users: {
            id:user.id,
            full_name:user.full_name,
            email:user.email,
            role:user.role,
            profile_picture:user.profile_picture,
            
            
        }
    })
    } catch (error) {
     console.log("Error while logging in" , error);
     return res.status(500).json({message: "Internal server error while logging in "})   
    }
}


//getloggedin User
export const getloggedin = async( req, res) => {
    return res.status(200).json({
        users:req.users
    })
}

//logout
export const logout = async(req,res) => {
    res.clearCookie("token",cookieOptions);
    return res.status(200).json({
        message: "You have logged out successfully.",
    })
}



