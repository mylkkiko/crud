import { Request, Response, NextFunction } from "express";
import { Prisma } from "../generated/client";
import { AppError } from "../errors/AppError";
import { ZodError } from "zod";

export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    _next: NextFunction
) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ success: false, error: err.message });
    }

    if (err instanceof ZodError) {
        const formattedErrors = err.issues.map((issue) => ({
            field: issue.path.join('.'), 
            message: issue.message,
            code: issue.code,
        }));
        return res.status(400).json({ 
            success: false,
            error: 'Validation failed',
            details: formattedErrors 
        });
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2002") {
            return res.status(409).json({ success: false, error: "Email already exists" });
        }
        if (err.code === "P2025") {
            return res.status(404).json({ success: false, error: "User not found" });
        }
    }

    if (err instanceof SyntaxError && "body" in err) {
        return res.status(400).json({ success: false, error: "Invalid JSON" });
    }

    console.error(err);
    return res.status(500).json({ success: false, error: "Internal server error" });
}