"use client"

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { apiFetch } from "@/lib/api";
import { CreateUserInput } from "@/types/types";

export default function NewUserPage() {
    const router = useRouter();
    const [serverError, setServerError] = useState("");
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CreateUserInput>();

    const onSubmit = async (data: CreateUserInput) => {
        setServerError("");
        try {
            await apiFetch("/users", {
                method: "POST",
                body: JSON.stringify(data),
            });
            router.push("/users");
            router.refresh();
        } catch (err) {
            if (err instanceof Error) {
                setServerError(err.message);
            }
        }
    };

    const inputClass =
        "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-zinc-100 placeholder:text-zinc-500 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30";
    const labelClass = "mb-2 block text-xs font-medium uppercase tracking-widest text-zinc-400";
    const fieldErrorClass = "mt-1.5 text-sm text-red-400";

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
                <Link
                    href="/users"
                    className="mb-8 inline-flex items-center text-sm font-medium text-zinc-400 transition-colors hover:text-indigo-300"
                >
                    ← Back to users
                </Link>

                <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/40">
                    <div className="border-b border-zinc-800 px-6 py-6 sm:px-8">
                        <h1 className="text-3xl font-semibold tracking-tight text-white">Create user</h1>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                        <div className="space-y-6 px-6 py-6 sm:px-8">
                            <div>
                                <label htmlFor="name" className={labelClass}>Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Anna Melqonyan"
                                    className={inputClass}
                                    {...register("name", { required: "Name is required" })}
                                />
                                {errors.name && <p className={fieldErrorClass}>{errors.name.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="email" className={labelClass}>Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="anna@mail.am"
                                    className={inputClass}
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Invalid email",
                                        },
                                    })}
                                />
                                {errors.email && <p className={fieldErrorClass}>{errors.email.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="password" className={labelClass}>Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    autoComplete="new-password"
                                    className={inputClass}
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: { value: 6, message: "Password must be at least 6 characters" },
                                    })}
                                />
                                {errors.password && <p className={fieldErrorClass}>{errors.password.message}</p>}
                            </div>

                            {serverError && (
                                <p className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                                    <span aria-hidden="true">⚠</span>
                                    {serverError}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center justify-end gap-3 border-t border-zinc-800 bg-zinc-800/30 px-6 py-4 sm:px-8">
                            <Link
                                href="/users"
                                className="rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSubmitting ? "Creating..." : "Create"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}