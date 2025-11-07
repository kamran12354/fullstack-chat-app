import React, { useState } from "react";
import useChatStore from "../store/useChatStore";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const sendMessage = useChatStore((s) => s.sendMessage);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() && !file) return;

    // If there's a file, convert to base64 (backend expects data URL in example)
    let image;
    if (file) {
      image = await toBase64(file);
    }

    try {
      await sendMessage({ text, image });
      setText("");
      setFile(null);
    } catch (err) {
      alert("Failed to send");
    }
  };

  const toBase64 = (file) =>
    new Promise((res, rej) => {
      const reader = new FileReader();
      reader.onload = () => res(reader.result);
      reader.onerror = (err) => rej(err);
      reader.readAsDataURL(file);
    });

  return (
    <form onSubmit={handleSend} className="p-3 border-t bg-white flex items-center gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 border rounded-lg px-3 py-2"
      />
      <label className="cursor-pointer">
        <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
        <span className="px-3 py-2 border rounded-lg text-sm">Attach</span>
      </label>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Send</button>
    </form>
  );
};

export default MessageInput;
