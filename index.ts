import express from "express"
import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "./generated/prisma/client.js"



const app = express()
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })


app.use(express.json())

 app.get('/users', async (req,res) => {
    const users = await prisma.user.findMany({
        where: {
            nationality: {
                in: ['German','Brazilian']
            }
        }
    })
    res.json(users)
 })

app.listen(4000, () => {
  console.log("Server running on port 4000")
})