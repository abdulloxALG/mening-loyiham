import { createSlice } from "@reduxjs/toolkit";

const savedUsers = localStorage.getItem("users");
const initialUsers = savedUsers ? JSON.parse(savedUsers) : [];

const saveToStorage = (state) => {
    localStorage.setItem("users", JSON.stringify(state));
};

const userSlice = createSlice({
    name: "users",
    initialState: initialUsers,
    reducers: {
        addUser: (state, action) => {
            state.push(action.payload);
            saveToStorage(state);
        },

        updateUser: (state, action) => {
            const { id, name, email, enroll, date } = action.payload;
            const user = state.find(u => u.id === id);

            if (user) {
                user.name = name;
                user.email = email;
                user.date = date;
                user.enroll = enroll;
                saveToStorage(state);
            }
        },

        deleteUser: (state, action) => {
            const { id } = action.payload;
            const newState = state.filter(u => u.id !== id);
            saveToStorage(newState);
            return newState;
        },
    }
});

export const { addUser, updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;
