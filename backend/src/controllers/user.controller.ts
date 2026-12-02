import { success } from "zod";
import * as userService from "../services/user.service";
import { Request, Response } from "express";

export const createUser = async(req: Request, res: Response) => {
    const { name, email, password } = req.body;
    const user = await userService.create({ name, email, password });
    res.status(201).json({ success: true, data: user });
}

export const getAllUsers = async(req: Request, res: Response) => {
    const users = await userService.getAll();
    res.status(200).json({ success: true, data: users });
}

export const getUserById = async(req: Request, res: Response) => {
    const { id } = req.params;
    const user = await userService.getById({ id });
    res.status(200).json({ success: true, data: user });
}

export const remove = async(req: Request, res: Response) => {
    const { id } = req.params;
    await userService.remove({ id });
    res.status(200).json({ success: true, data: { message: "User deleted" } });
}

export const update = async(req: Request, res: Response) => {
    const { id } = req.params;
    const { name, email, password } = req.body;
    const updatedUser = await userService.updateUser({ id }, { name, email, password });
    res.status(200).json({ success: true, data: updatedUser });
}