import express from "express"
import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "./generated/prisma/client.js"



const app = express()
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })


app.use(express.json())

 app.get('/users', async (req,res) => {
    const users = await prisma.user.findMany()
    res.json(users)
 })


 app.put('/users', async (req,res) => {
    const updateUsers = await prisma.user.update({
        where: { email: 'bob@example.com' },
        data: {
            age: 18,
            nationality: 'moroccan'
        }
    })
    res.json(updateUsers)
 })


 app.delete('/users', async (req,res) => {
    const deleteUsers = await prisma.user.delete({
        where: { email: 'bob@example.com' },
    })
    res.json(deleteUsers)
 })



app.listen(4000, () => {
  console.log("Server running on port 4000")
})