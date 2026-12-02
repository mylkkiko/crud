import prisma from "./db";

const getAllUsers = async() => {
    const data = await prisma.user.findMany();
    return data;
}

const d = await getAllUsers();
console.log(d);
await prisma.$disconnect();