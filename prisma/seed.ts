import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../generated/prisma/client.js"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })
async function seed (){
    await prisma.user.createMany({
  data: [
    { name: "Alice", email: "alice@example.com", nationality: "German", age: 19 },
    { name: "Bob", email: "bob@example.com", nationality: "Brazilian", age: 29},
  ],
  skipDuplicates: true
})
}

seed()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect())