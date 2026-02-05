// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

// type signupData = {
//     firstName: string;
//     lastName: string;
//     email: string;
//     password: string;
// }
// type loginData = {
//     email: string;
//     password: string;
// }
// type AuthState = {
//     user: any | null
//     token: string | null
//     loading: boolean
//     error: string | null
// }

// const initialState: AuthState = {
//     user: null,
//     token: null,
//     loading: false,
//     error: null
// }

// export const signup = createAsyncThunk('auth/signup', async (data: signupData, { rejectWithValue }) => {
//     try {
//         const response = await fetch('http://192.168.1.81:80/signup/', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify(data)
//         })
//         if (!response.ok) {
//             throw new Error('Network response was not ok')
//         }
//         const result = await response.json()
//         return result
//     } catch (error) {
//         return rejectWithValue(error)
//     }
// })

// export const login = createAsyncThunk('auth/login', async (data: loginData, { rejectWithValue }) => {
//     try {
//         const response = await fetch('http://192.168.1.81:80/login/', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify(data)
//         })
//         if (!response.ok) {
//             throw new Error('Network response was not ok')
//         }
//         const result = await response.json()
//         return result
//     } catch (error) {
//         return rejectWithValue(error)
//     }
// })

// const authSlice = createSlice({
//     name: 'auth',
//     initialState,
//     reducers: {
//         logout(state) {
//             state.user = null
//             state.token = null
//         },
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase(signup.pending, (state) => {
//                 state.loading = true
//                 state.error = null
//             })
//             .addCase(signup.fulfilled, (state, action) => {
//                 state.loading = false
//                 state.user = {
//                     id: action.payload.user.id,
//                     firstName: action.payload.user.firstName,
//                     lastName: action.payload.user.lastName,
//                     email: action.payload.user.email,
//                     password: action.payload.user.password,

//                 }
//                 state.token = action.payload.token
//             })
//             .addCase(signup.rejected, (state, action) => {
//                 state.loading = false
//                 state.error = action.payload as string
//             })

//             //  for login cases
//             .addCase(login.pending, (state) => {
//                 state.loading = true
//                 state.error = null
//             })
//             .addCase(login.fulfilled, (state, action) => {
//                 state.loading = false
//                 state.user = {
//                     id: action.payload.user.id,
//                     firstName: action.payload.user.firstName,
//                     lastName: action.payload.user.lastName,
//                     email: action.payload.user.email,
//                     password: action.payload.user.password,
//                 }
//                 state.token = action.payload.token
//             })
//             .addCase(login.rejected, (state, action) => {
//                 state.loading = false
//                 state.error = action.payload as string
//             })

//     }
// })
// export const { logout } = authSlice.actions
// export default authSlice.reducer



'use client';
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../types/User";
import { RootState } from "./store";



type AuthState = {
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string | null;
};

const initialState: AuthState = {
    user: null,
    token: null,
    loading: false,
    error: null
};

// ✅ Signup thunk
export const signup = createAsyncThunk(
    'auth/signup',
    async (data: { firstName: string; lastName: string; email: string; password: string }, { rejectWithValue }) => {
        try {
            const response = await fetch('http://192.168.1.146/signup/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Signup failed');
            const result = await response.json();
            return result;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// ✅ Login thunk
export const login = createAsyncThunk(
    'auth/login',
    async (data: { email: string; password: string }, { rejectWithValue }) => {
        try {
            const response = await fetch('http://192.168.1.146/login/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Login failed');
            const result = await response.json();
            return result;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
            state.token = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // signup
            .addCase(signup.pending, (state) => { state.loading = true; state.error = null; })

            .addCase(signup.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.user = {
                    firstName: action.payload.user.first_name,
                    lastName: action.payload.user.last_name,
                    email: action.payload.user.email,
                    sku: action.payload.user.sku,
                };
                state.token = action.payload.token;
            })
            .addCase(signup.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })

            // login
            .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(login.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.user = {
                    firstName: action.payload.user.first_name,
                    lastName: action.payload.user.last_name,
                    email: action.payload.user.email,
                    sku: action.payload.user.sku,
                };
                state.token = action.payload.token;
            })
            .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });
    }
});

export const { logout } = authSlice.actions;
export const selectAuth = (state: RootState) => state.auth;
export default authSlice.reducer;
