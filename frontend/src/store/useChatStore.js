// src/store/useChatStore.js
import { create } from "zustand";
import axiosInstance from "../utils/axiosInstance";

const useChatStore = create((set, get) => ({
  users: [],
  messages: [],
  selectedUser: null,

  // ✅ Fetch all users for sidebar
  fetchUsers: async () => {
    try {
      const res = await axiosInstance.get("/message/users");
      set({ users: res.data });
    } catch (error) {
      console.error("fetchUsers error:", error);
    }
  },

  // ✅ Load messages for a specific user
  loadMessages: async (user) => {
    if (!user?._id) {
      console.error("❌ loadMessages called without valid user");
      return;
    }

    try {
      const res = await axiosInstance.get(`/message/${user._id}`);
      set({ messages: res.data, selectedUser: user });
    } catch (error) {
      console.error("loadMessages error:", error);
    }
  },

  // ✅ Send message safely
  sendMessage: async (payload) => {
    const { selectedUser, messages } = get();

    if (!selectedUser?._id) {
      console.error("❌ No user selected. Cannot send message.");
      return;
    }

    try {
      const res = await axiosInstance.post(
        `/message/send/${selectedUser._id}`,
        payload
      );

      set({ messages: [...messages, res.data] });
      return res.data;
    } catch (error) {
      console.error("sendMessage error:", error);
      throw error;
    }
  },
}));

export default useChatStore;
