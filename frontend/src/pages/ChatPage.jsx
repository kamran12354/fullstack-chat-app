import React, { useEffect } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import MessageInput from "../components/MessageInput";
import useAuthStore from "../store/useAuthStore";
import useChatStore from "../store/useChatStore";

const ChatPage = () => {
  const { user, checkAuth } = useAuthStore();
  const { loadMessages, selectedUser } = useChatStore();

  useEffect(() => {
    // verify session and set user
    checkAuth();
  }, []);

  // optional: if user refreshes and selectedUser lost, you can preselect first user
  // No heavy sync here.

  return (
    <div className="h-screen flex flex-col md:flex-row">
      <div className="md:w-80 w-full">
        <Sidebar onSelect={(u) => loadMessages(u._id)} />
      </div>

      <div className="flex-1 flex flex-col">
        <ChatWindow />
        <MessageInput />
      </div>
    </div>
  );
};

export default ChatPage;
