"use client";

import { useEffect } from "react";
import { useUserStore } from "../store";

type UserDetailClientProps = {
  id: string;
  name: string;
  email: string;
};

export default function UserDetailClient({ id, name, email }: UserDetailClientProps) {
  const selectedUserId = useUserStore((state) => state.selectedUserId);
  const setSelectedUserId = useUserStore((state) => state.setSelectedUserId);

  useEffect(() => {
    setSelectedUserId(id);
  }, [id, setSelectedUserId]);

  return (
    <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
      <p className="font-medium text-slate-900">Client-side selected user state</p>
      <p>Selected user id: {selectedUserId ?? "none"}</p>
      <p className="mt-2">Name: {name}</p>
      <p>Email: {email}</p>
      <p className="mt-2 text-slate-600">This value is stored in Zustand and survives route transitions inside the app.</p>
    </div>
  );
}
