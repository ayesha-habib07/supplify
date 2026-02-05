import { createSlice, nanoid, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";

type User = {
    id: string,
    name: string,
    email: string,
}
type UserState = {
    users: User[],
    apiUsers: User[],
    isLoading: boolean,
    error: string | null,
}
type AddUserPayload = {
    name: string
    email: string
}

const initialState: UserState = {
    users: [],
    apiUsers: [],
    isLoading: false,
    error: null,
}
export const fetchApiUsers = createAsyncThunk<User[]>("fetchApiUsers", async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();
});


export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        addUser: (state, action: PayloadAction<AddUserPayload>) => {
            console.log(action.payload);
            const user: User = {
                id: nanoid(),
                name: action.payload.name,
                email: action.payload.email,
            }
            state.users.push(user);
        },
        removeUser: (state, action: PayloadAction<string>) => {
            state.users = state.users.filter((user) => user.id !== action.payload);
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchApiUsers.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchApiUsers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.apiUsers = action.payload;
                console.log(action);
            })
            .addCase(fetchApiUsers.rejected, (state) => {
                state.isLoading = false;
                state.error = "Failed to fetch users";
            });
    }
})

export const { addUser, removeUser } = userSlice.actions
export default userSlice.reducer