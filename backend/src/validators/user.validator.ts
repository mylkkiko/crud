import * as z from "zod";

export const createUserSchema = z.object({
    name: z.string().min(1, { error: "Name is required" }),
    email: z.email({ error: "Invalid email address" }),
    password: z.string().min(6, { error: "Password must be at least 6 characters" })
});

export const updateUserSchema = createUserSchema.partial();

export const idParamSchema = z.object({
    id: z.coerce.number().int().positive()
});

export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
