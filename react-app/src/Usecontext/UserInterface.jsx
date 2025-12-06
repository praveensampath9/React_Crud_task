// Usecontext/UserInterface.jsx
import { createContext, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
export const UserInterface = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((u) => ({ ...u, liked: false }));
        setUsers(formatted);
      });
  }, []);

  const addUser = (newUser) => {
    const id = newUser.id ? Number(newUser.id) : Date.now();

    const userToAdd = {
      id,
      name: newUser.name || "",
      username: newUser.username || `user${id}`,
      email: newUser.email || "",
      phone: newUser.phone || "",
      website: newUser.website || "",
      address: {
        street: newUser.address?.street || "",
        suite: newUser.address?.suite || "",
        city: newUser.address?.city || "",
        zipcode: newUser.address?.zipcode || "",
      },
      company: {
        name: newUser.company?.name || "",
      },
      liked: false,
    };

    setUsers((prev) => [userToAdd, ...prev]);
  };

  const toggleLike = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, liked: !u.liked } : u))
    );
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    toast.error("User Deleted!");
  };

  const editUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    toast.info("User Updated Successfully!");
  };

  return (
    <UserInterface.Provider
      value={{ users, addUser, toggleLike, deleteUser, editUser }}
    >
      {children}
    </UserInterface.Provider>
  );
};
