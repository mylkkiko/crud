import prisma from "../db";
import { AppError } from "../errors/AppError";
import { SafeUser } from "../types/user";
import bcrypt from "bcryptjs";
import { createUserSchema, idParamSchema, updateUserSchema } from "../validators/user.validator";

const userSelect = { id: true, name: true, email: true, createdAt: true, updatedAt: true }

export async function create(input: unknown): Promise<SafeUser> {
    const data = createUserSchema.parse(input);
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(data.password, salt);
    const user = await prisma.user.create({
        data: { name: data.name, email: data.email, password: passwordHash },
        select: userSelect
    });
    return user;
}

export async function getAll(): Promise<SafeUser[]> {
    const data = await prisma.user.findMany({ select: userSelect });
    return data;
}

export async function getById(params: unknown): Promise<SafeUser> {
    const { id } = idParamSchema.parse(params);
    const user = await prisma.user.findUnique({ where: { id }, select: userSelect });
    if (!user) {
        throw AppError.from({ statusCode: 404, message: "User not found" });
    }
    return user;
}

export async function remove(params: unknown) {
    const { id } = idParamSchema.parse(params);
    await prisma.user.delete({ where: { id } });
}

export async function updateUser(params: unknown, input: unknown): Promise<SafeUser> {
    const { id } = idParamSchema.parse(params);
    const data = updateUserSchema.parse(input);
    if (data.password) {
        data.password = await bcrypt.hash(data.password, 10);
    }
    const updatedUser = await prisma.user.update({
        where: { id },
        data,
        select: userSelect
    });
    return updatedUser;
}