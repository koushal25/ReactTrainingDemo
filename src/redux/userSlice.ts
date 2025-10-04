import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface User {
  No: number;
  Name: string;
  Address: string;
}

interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  searchTerm: string; // new
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  searchTerm: '',
};

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get<User[]>("http://localhost:9999/emps", {
    headers: { Authorization: "Bearer " + token },
  });
  return res.data;
});

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const index = state.users.findIndex(u => u.No === action.payload.No);
      if (index !== -1) state.users[index] = action.payload;
    },
    deleteUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter(u => u.No !== action.payload);
    },
     setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.users = action.payload;
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to fetch users";
    });
  },
});

export const { addUser, updateUser, deleteUser,setSearchTerm } = usersSlice.actions;
export default usersSlice.reducer;
