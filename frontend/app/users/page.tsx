import DeleteUser from "@/components/DeleteButton";
import { apiFetch } from "@/lib/api";
import { ApiResponse, User } from "@/types/types";
import Link from "next/link";

export default async function UsersPage() {
    const { data: users } = await apiFetch<ApiResponse<User[]>>("/users");

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
            <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-3xl font-semibold tracking-tight text-white">Users</h1>
                    <Link
                        href="/users/new"
                        className="inline-flex items-center rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:bg-indigo-400 hover:shadow-indigo-400/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                    >
                        Create user
                    </Link>
                </div>
                <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/40">
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-sm">
                            <thead className="bg-zinc-800/50">
                                <tr>
                                    <th className="px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-zinc-400">id</th>
                                    <th className="px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-zinc-400">name</th>
                                    <th className="px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-zinc-400">email</th>
                                    <th className="px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-zinc-400"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {
                                    users.map(user => (
                                        <tr key={user.id} className="group cursor-pointer transition-colors duration-200 hover:bg-indigo-500/10">
                                            <td className="whitespace-nowrap p-0">
                                                <Link
                                                    href={`/users/${user.id}`}
                                                    tabIndex={-1}
                                                    aria-hidden="true"
                                                    className="block px-6 py-4 text-zinc-500 transition-colors duration-200 group-hover:text-zinc-400"
                                                >
                                                    {user.id}
                                                </Link>
                                            </td>
                                            <td className="whitespace-nowrap p-0">
                                                <Link
                                                    href={`/users/${user.id}`}
                                                    className="block px-6 py-4 font-medium text-zinc-100 transition-colors duration-200 group-hover:text-indigo-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-400"
                                                >
                                                    {user.name}
                                                </Link>
                                            </td>
                                            <td className="whitespace-nowrap p-0">
                                                <Link
                                                    href={`/users/${user.id}`}
                                                    tabIndex={-1}
                                                    aria-hidden="true"
                                                    className="block px-6 py-4 text-zinc-400 transition-colors duration-200 group-hover:text-zinc-300"
                                                >
                                                    {user.email}
                                                </Link>
                                            </td>
                                            <td className="whitespace-nowrap p-0">
                                                <DeleteUser id={user.id} />
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
