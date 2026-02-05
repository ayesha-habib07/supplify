import { API_BASE_URL } from "./api";
import { RootState } from "../redux/store";




export const authFetch = async (
    url: string,
    getState: () => RootState,
    options: RequestInit = {}
) => {
    const token = getState().auth.token;

    if (!token) {
        throw new Error("No token found")
    }

    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers: {
            ...options.headers || {},
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    })
    return response;
}