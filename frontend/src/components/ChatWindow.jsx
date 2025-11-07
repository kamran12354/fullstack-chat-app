import React, { useEffect, useRef } from "react";
import useChatStore from "../store/useChatStore";
import useAuthStore from "../store/useAuthStore";

const ChatWindow = () => {
  const { messages, selectedUser } = useChatStore();
  const { user } = useAuthStore();
  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, selectedUser]);

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-500">Select a user to start chat</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {messages.map((m) => {
          const isMine = m.senderId === (user?._id || user);
          return (
            <div key={m._id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
              <div className={`${isMine ? "bg-blue-600 text-white" : "bg-white border"} rounded-lg p-3 max-w-[70%]`}>
                {m.text && <div className="whitespace-pre-wrap">{m.text}</div>}
                {m.image && <img src={m.image} alt="sent" className="mt-2 max-w-full rounded" />}
                <div className="text-xs text-gray-400 mt-2 text-right">{new Date(m.createdAt).toLocaleString()}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChatWindow;
