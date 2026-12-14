import {Pool} from "pg"
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
    database:process.env.DB_NAME,
    port:process.env.DB_PORT,
    host: process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    user:process.env.DB_USER

})


pool.on("connect", () => {
    "Database connected successfully."
})

pool.on("error", (err) => {
    "Database Error occured during connection", err
})

export default pool;