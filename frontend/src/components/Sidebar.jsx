// src/components/Sidebar.jsx
import { useEffect } from "react";
import useChatStore from "../store/useChatStore";

const Sidebar = () => {
  const { users, fetchUsers, loadMessages, selectedUser } = useChatStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div className="w-1/4 bg-gray-100 h-screen p-4 border-r overflow-y-auto">
      <h2 className="text-lg font-semibold mb-4">Chats</h2>

      {users.length === 0 && <p>No users found</p>}

      {users.map((user) => (
        <div
          key={user._id}
          onClick={() => loadMessages(user)}
          className={`p-2 rounded-lg mb-2 cursor-pointer transition 
            ${selectedUser?._id === user._id ? "bg-blue-500 text-white" : "hover:bg-gray-200"}
          `}
        >
          {user.fullName}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
