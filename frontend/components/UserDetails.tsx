"use client"

import { User } from "@/types/types";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import Link from "next/link";
import { useState } from "react";

export default function UserDetails({ user }: { user: User }) {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        try {
            await apiFetch(`/users/${user.id}`, { 
                method: "PUT",
                body: JSON.stringify({ name, email })
            });
            setIsEditing(false);
            router.refresh();
        } catch(err) {
            if(err instanceof Error) {
                setError(err.message);
            }
        }
    }

    return (
        <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
            <Link
                href={"/users"}
                className="mb-8 inline-flex items-center text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
                ← Back to users
            </Link>
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/40">
                <div className="border-b border-zinc-800 px-6 py-6 sm:px-8">
                    <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">ID #{user.id}</p>
                    <h1 className="mt-2 break-words text-3xl font-semibold tracking-tight text-white">{user.name}</h1>
                </div>
                <form onSubmit={handleSave}>
                    <dl className="divide-y divide-zinc-800">
                        <div className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:gap-6 sm:px-8">
                            <dt className="text-xs font-medium uppercase tracking-widest text-zinc-400 sm:w-32 sm:shrink-0">Name</dt>
                            {
                                isEditing ? (
                                    <input
                                        type="text"
                                        autoComplete="name"
                                        className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition duration-200 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 sm:flex-1"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                ) : (<dd className="min-w-0 text-sm text-zinc-100 wrap-anywhere sm:flex-1">{user.name}</dd>)
                            }
                        </div>
                        <div className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:gap-6 sm:px-8">
                            <dt className="text-xs font-medium uppercase tracking-widest text-zinc-400 sm:w-32 sm:shrink-0">Email</dt>
                            {
                                isEditing ? (
                                    <input
                                        type="email"
                                        autoComplete="email"
                                        className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition duration-200 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 sm:flex-1"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                ) : (<dd className="min-w-0 text-sm text-zinc-100 wrap-anywhere sm:flex-1">{user.email}</dd>)
                            }
                        </div>
                    </dl>
                    {error && (
                        <div className="px-6 pb-5 sm:px-8">
                            <p
                                role="alert"
                                className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-300"
                            >
                                <span aria-hidden="true" className="leading-5">⚠</span>
                                <span className="min-w-0 wrap-anywhere">{error}</span>
                            </p>
                        </div>
                    )}
                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-zinc-800 bg-zinc-800/30 px-6 py-4 sm:px-8">
                        <div aria-hidden="true" className="h-10 w-24" />
                        {isEditing ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setName(user.name);
                                        setEmail(user.email);
                                        setIsEditing(false);
                                    }}
                                    className="inline-flex items-center rounded-lg border border-zinc-700 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 transition duration-200 hover:bg-zinc-800 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="inline-flex items-center rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:bg-indigo-400 hover:shadow-indigo-400/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                                >
                                    Save
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className="inline-flex items-center rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:bg-indigo-400 hover:shadow-indigo-400/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                                >
                                    Edit
                                </button>
                            </>
                        )}
                    </div>
                </form>
            </div>
        </div>
    )
}