import { createContext, useContext, useState, type ReactNode } from "react";
import type { User } from "../types/User";

type UserContextType = {
  users: User[];

  addUser: (user: User) => void;
  deleteUser: (id: string) => void;
  editUser: (updatedUser: User) => void;
};

const UserContext = createContext<UserContextType | null>(null);

const mockData: User[] = [
  {
    id: "1",
    lastName: "Петров",
    firstName: "Петр",
    patronymic: "Сергеевич",
    email: "petrov_ps@mail.com",
    login: "petrov_ps",
  },
];

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>(mockData);

  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const editUser = (updatedUser: User) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
    );
  };

  return (
    <UserContext.Provider
      value={{
        users,
        addUser,
        deleteUser,
        editUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUsers must be used inside UserProvider");
  }

  return context;
};
