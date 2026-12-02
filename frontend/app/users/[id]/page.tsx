import UserDetails from "@/components/UserDetails";
import { apiFetch } from "@/lib/api";
import { ApiResponse, User } from "@/types/types";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    let userData:User;
    try{
        const { data } = await apiFetch<ApiResponse<User>>(`/users/${id}`);
        userData = data;
    } catch {
        notFound();
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
            <UserDetails user={userData} />
        </div>
    )
}