import { create } from "zustand";

type User = {
  id: number;
  name: string;
  email: string;
};

interface UserStore {
  users: User[];
  filteredUsers: User[];
  searchQuery: string;
  selectedUserId: string | null;
  setSearchQuery: (query: string) => void;
  setUsers: (users: User[]) => void;
  setSelectedUserId: (id: string) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  filteredUsers: [],
  searchQuery: "",
  selectedUserId: null,
  setSearchQuery: (query: string) =>
    set((state) => ({
      searchQuery: query,
      filteredUsers: state.users.filter((user) =>
        user.name.toLowerCase().includes(query.toLowerCase()),
      ),
    })),
  setUsers: (users: User[]) =>
    set((state) => ({
      users,
      filteredUsers: state.searchQuery
        ? users.filter((user) =>
            user.name
              .toLowerCase()
              .includes(state.searchQuery.toLowerCase()),
          )
        : users,
    })),
  setSelectedUserId: (id: string) =>
    set(() => ({
      selectedUserId: id,
    })),
}));
