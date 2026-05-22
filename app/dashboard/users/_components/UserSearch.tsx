"use client";

import Link from "next/link";
import { useEffect, type ChangeEvent } from "react";
import { useUserStore, type User } from "../store";

const UserSearch = ({ users }: { users: User[] }) => {
  const filteredUsers = useUserStore((state) => state.filteredUsers);
  const searchQuery = useUserStore((state) => state.searchQuery);
  const setSearchQuery = useUserStore((state) => state.setSearchQuery);
  const setUsers = useUserStore((state) => state.setUsers);

  useEffect(() => {
    setUsers(users);
  }, [users, setUsers]);

  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const finalListOfUsers = searchQuery ? filteredUsers : users;

  return (
    <div className="space-y-4">
      <input
        type="search"
        value={searchQuery}
        onChange={onChangeHandler}
        placeholder="Search for users"
        className="w-full border px-3 py-2"
      />
      <div className="space-y-3">
        {finalListOfUsers?.map((user) => (
          <article key={user.id} className="rounded-md border p-4">
            <Link href={`/dashboard/users/${user.id}`}>{user.name}</Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default UserSearch;
