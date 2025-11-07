// src/store/useAuthStore.js
import { create } from "zustand";
import axiosInstance from "../utils/axiosInstance";

const useAuthStore = create((set) => ({
  // ✅ Current logged-in user info
  user: null,

  // ✅ Loading state while checking auth
  loading: true,

  // ✅ Manually set user info (e.g., after login)
  setUser: (user) => set({ user }),

  // ✅ Logout user and clear auth cookie
  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch (e) {
      // ignore errors (e.g. if already logged out)
    }
    set({ user: null });
  },

  // ✅ Check if user is still authenticated (cookie-based)
  checkAuth: async () => {
    try {
      // request sent to backend to verify session or JWT
      const res = await axiosInstance.get("/auth/check-auth");

      // if valid, set user data and stop loading
      set({ user: res.data, loading: false });
    } catch (e) {
      // if invalid or expired token → reset
      set({ user: null, loading: false });
    }
  },
}));

export default useAuthStore;
