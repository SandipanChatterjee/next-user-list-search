"use client";

import Link from "next/link";
import React, { useEffect, useReducer } from "react";

const initialState = {
  users: [],
  filteredUsers: [],
};

const reducer = (state: any, action: any) => {
  switch (action.type) {
    case "INITIALIZE_USERS":
      return {
        ...state,
        users: [...action.payload],
      };
    case "FILTER_USERS":
      return {
        ...state,
        filteredUsers: state.users.filter((user: any) =>
          user.name.toLowerCase().includes(action.payload.toLowerCase()),
        ),
      };
    default:
      return state;
  }
};

const UserSearch = ({ users }: { users: any[] }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: "FILTER_USERS",
      payload: e.target.value,
    });
  };

  useEffect(() => {
    dispatch({
      type: "INITIALIZE_USERS",
      payload: users,
    });
  }, [users]);

  console.log("State#", state);

  const finalListOfUsers =
    state.filteredUsers.length > 0 ? state.filteredUsers : state.users;

  return (
    <div className="space-y-4">
      <input
        type="search"
        onChange={onChangeHandler}
        placeholder="Search for users"
        className="w-full border px-3 py-2"
      />
      <div className="space-y-3">
        {finalListOfUsers?.map((user: any) => (
          <article key={user.id} className="rounded-md border p-4">
            <Link href={`/dashboard/users/${user.id}`}>{user.name}</Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default UserSearch;
