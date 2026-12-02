"use client"

import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function DeleteUser({ id }: { id: number }) {
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm("Delete this user?")) return;
        try {
            await apiFetch(`/users/${id}`, {
                method: "DELETE",
            });
            router.push("/users");
            router.refresh();
        } catch(err) {
            if(err instanceof Error) {
                alert(err.message);
            }
        }
    }
    return (
        <button
            type="button"
            onClick={handleDelete}
            aria-label="Delete user"
            className="rounded-lg p-2 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400"
        >
            <Trash2 size={18} />
        </button>
    )
}