// // import { createSlice, PayloadAction } from '@reduxjs/toolkit'
// // import { Product } from '../../types/Product'

// // type ProductState = {
// //     products: Product[]
// // }

// // const initialState: ProductState = {
// //     products: [],
// // }

// // const productSlice = createSlice({
// //     name: 'products',
// //     initialState,
// //     reducers: {
// //         addOrUpdateProduct(state, action: PayloadAction<Product>) {
// //             const index = state.products.findIndex(
// //                 (p) => p.id === action.payload.id
// //             )

// //             if (index !== -1) {
// //                 state.products[index] = action.payload
// //             } else {
// //                 state.products.unshift(action.payload)
// //             }
// //         },

// //         deleteProduct(state, action: PayloadAction<string>) {
// //             state.products = state.products.filter(
// //                 (p) => p.id !== action.payload
// //             )
// //         },
// //     },
// // })

// // export const { addOrUpdateProduct, deleteProduct } =
// //     productSlice.actions

// // export default productSlice.reducer






// import { createSlice, PayloadAction } from '@reduxjs/toolkit'
// import { Product } from '../../types/Product'

// type ProductsState = {
//     items: Product[]
// }

// const initialState: ProductsState = {
//     items: [],
// }

// const productsSlice = createSlice({
//     name: 'products',
//     initialState,
//     reducers: {
//         addProduct(state, action: PayloadAction<Product>) {
//             state.items.unshift(action.payload)
//         },

//         updateProduct(state, action: PayloadAction<Product>) {
//             const index = state.items.findIndex(
//                 (p) => p.id === action.payload.id
//             )
//             if (index !== -1) {
//                 state.items[index] = action.payload
//             }
//         },

//         deleteProduct(state, action: PayloadAction<string>) {
//             state.items = state.items.filter(
//                 (p) => p.id !== action.payload
//             )
//         },
//     },
// })

// export const {
//     addProduct,
//     updateProduct,
//     deleteProduct,
// } = productsSlice.actions

// export default productsSlice.reducer




// redux/productSlice.ts
// import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
// import { Product } from '../types/Product'

// ✅ Async thunks for CRUD

// GET all products
// export const fetchProducts = createAsyncThunk(
//     'products/fetchAll',
//     async () => {
//         const res = await fetch('http://192.168.1.146:80/products/all', {
//             headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//         })
//         if (!res.ok) throw new Error('Failed to fetch products')
//         return res.json() as Promise<Product[]>
//     }
// )


// export const fetchProducts = createAsyncThunk(
//     'products/fetchAll',
//     async (_, { rejectWithValue }) => {
//         try {
//             const res = await fetch('http://192.168.1.81:80/products/all', {
//                 //headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//                 headers: { Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTc3MDExMjY5NSwianRpIjoiYWJhOWE1YjItOGUyMS00MzA0LTliODItMzdkMjA3NzE3N2NkIiwidHlwZSI6ImFjY2VzcyIsInN1YiI6ImFsaW5hIiwibmJmIjoxNzcwMTEyNjk1LCJjc3JmIjoiNGY5YTJhNjctZDM1ZS00ODQ0LWI5MjgtNzQzZWQzMzBhZDdlIiwiZXhwIjoxNzcwMTEzMjk1fQ.J1usDkRi7VIQ_gplnpQ4zHD_6jzMamF1W0JF26YaFDg` },
//             })
//             if (!res.ok) {
//                 throw new Error('Failed to fetch products')
//             }
//             const data = await res.json()
//             console.log('Response From BE', data)
//             return data

//         } catch (err: any) {
//             return rejectWithValue(err.message)
//         }
//     }
// )

// const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTc3MDEyMDUzNSwianRpIjoiNWM0YzgyMGEtMzVmOS00ZTJkLWI3ZTktNmIzMDFlMGI0NmYyIiwidHlwZSI6ImFjY2VzcyIsInN1YiI6ImFsaW5hIiwibmJmIjoxNzcwMTIwNTM1LCJjc3JmIjoiOTNjOGE0NjktMGZmNC00MWM4LWFiMDUtMjY3MmZhYTU4MDZmIiwiZXhwIjoxNzcwMTI3NzM1fQ.ZvXDjwb5PiCiMKRJ2gs7DGDIyT49j7uFA7xDRiDtcPo";

// export const fetchProducts = createAsyncThunk(
//     'products/fetchAll',
//     async (_, { rejectWithValue }) => {
//         try {
//             const res = await fetch('http://192.168.1.81:80/products/', {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             })

//             if (!res.ok) throw new Error('Failed to fetch products')

//             const raw = await res.json()

//             // ✅ NORMALIZATION LAYER
//             const normalized: Product[] = raw.map((p: any) => ({
//                 sku: p.SKU,
//                 name: p['Product Name'],
//                 price: Number(p.Price),
//                 costPrice: Number(p['Cost Price']),
//                 barcode: p.Barcode ?? '',
//             }))
//             return normalized
//         } catch (err: any) {
//             return rejectWithValue(err.message)
//         }
//     }
// )

// // GET single product
// // export const fetchProduct = createAsyncThunk(
// //     'products/fetchOne',
// //     async (sku: string) => {

// //         const res = await fetch(`http://192.168.1.81:80/products/${sku}`, {
// //             headers: { Authorization: `Bearer ${token}` },
// //         })
// //         if (!res.ok) throw new Error('Failed to fetch product')
// //         return res.json() as Promise<Product>
// //     }
// // )

// export const fetchProduct = createAsyncThunk(
//     'products/fetchOne',
//     async (sku: string) => {
//         const res = await fetch(`http://192.168.1.81:80/products/${sku}`, {
//             headers: { 'Accept': 'application/json', Authorization: `Bearer ${token}` },
//         })

//         if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`)
//         return await res.json()
//     }
// )

// // ADD product
// export const addProduct = createAsyncThunk(
//     'products/add',
//     async (product: Partial<Product>) => {
//         const res = await fetch('http://192.168.1.81:80/products/', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 Authorization: `Bearer ${token}`,
//             },
//             body: JSON.stringify(product),
//         })
//         if (!res.ok) throw new Error('Failed to add product')
//         return res.json() as Promise<Product>
//     }
// )

// // UPDATE product
// export const updateProduct = createAsyncThunk(
//     'products/update',
//     async (product: Product) => {
//         const res = await fetch(
//             `http://192.168.1.81:80/products/`,
//             {
//                 method: 'PUT',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     Authorization: `Bearer ${token}`,
//                 },
//                 body: JSON.stringify(product),
//             }
//         )
//         if (!res.ok) throw new Error('Failed to update product')
//         return res.json() as Promise<Product>
//     }
// )

// // DELETE product
// export const deleteProduct = createAsyncThunk(
//     'products/delete',
//     async (sku: string) => {
//         const res = await fetch(
//             `http://192.168.1.81:80/products/`,
//             {
//                 method: 'DELETE',
//                 headers: { Authorization: `Bearer ${token}` },
//             }
//         )
//         if (!res.ok) throw new Error('Failed to delete product')
//         return sku
//     }
// )

// // ✅ Slice
// type ProductsState = {
//     items: Product[]
//     singleProduct: Product | null
//     loading: boolean
//     error: string | null

// }

// const initialState: ProductsState = {
//     items: [],
//     singleProduct: null,
//     loading: false,
//     error: null,
// }

// const productsSlice = createSlice({
//     name: 'products',
//     initialState,
//     reducers: {},
//     extraReducers: (builder) => {
//         // FETCH ALL
//         builder.addCase(fetchProducts.pending, (state) => {
//             state.loading = true
//             state.error = null
//         })

//         builder.addCase(
//             fetchProducts.fulfilled,
//             (state, action: PayloadAction<any>) => {
//                 console.log('🔥 payload from BE:', action.payload)

//                 state.loading = false
//                 state.items = action.payload
//             }
//         )

//         builder.addCase(fetchProducts.rejected, (state, action) => {
//             state.loading = false
//             state.error = action.error.message || 'Error'
//         })

//         // ADD PRODUCT
//         builder.addCase(addProduct.fulfilled, (state, action: PayloadAction<Product>) => {
//             state.items.unshift(action.payload)
//         })

//         // UPDATE PRODUCT
//         builder.addCase(updateProduct.fulfilled, (state, action: PayloadAction<Product>) => {
//             const index = state.items.findIndex((p) => p.sku === action.payload.sku)
//             if (index !== -1) state.items[index] = action.payload
//         })

//         // DELETE PRODUCT
//         builder.addCase(deleteProduct.fulfilled, (state, action: PayloadAction<string>) => {
//             state.items = state.items.filter((p) => p.sku !== action.payload)
//         })


//             // for single product fetch 
//             .addCase(fetchProduct.pending, (state) => {
//                 state.loading = true
//                 state.error = null
//             })
//             .addCase(fetchProduct.fulfilled, (state, action) => {
//                 state.loading = false
//                 state.singleProduct = action.payload
//             })
//             .addCase(fetchProduct.rejected, (state, action) => {
//                 state.loading = false
//                 state.error = action.error.message || 'Failed to fetch product'
//             })

//     },

// })



// export default productsSlice.reducer




'use client';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';
import { Product } from '../types/Product';
// import { API_BASE_URL } from '../lib/api';
import { authFetch } from '../lib/authFetch';
import { API_BASE_URL } from '../lib/api';


// -----------------------
// ✅ Thunks
// -----------------------

// Fetch all products
export const fetchProducts = createAsyncThunk<
    Product[],
    void,
    { state: RootState }>(
        'products/fetchAll',
        async (_, { getState, rejectWithValue }) => {
            try {
                // authFetch handles token and base url
                const res = await authFetch('products/', getState);
                if (!res.ok) throw new Error('Failed to fetch products');

                const raw = await res.json();
                // ✅ Normalize backend data
                const normalized: Product[] = raw.map((p: any) => ({
                    sku: p.SKU,
                    name: p['Product Name'],
                    price: Number(p.Price),
                    costPrice: Number(p['Cost Price']),
                    barcode: p.Barcode ?? '',
                }));
                return normalized;
            } catch (err: any) {
                return rejectWithValue(err.message);
            }
        }
    );

// Fetch single product
export const fetchProduct = createAsyncThunk<Product, string, { state: RootState }>(
    'products/fetchOne',
    async (sku, { getState, rejectWithValue }) => {
        try {
            //    authfetch handles token and baseUrl
            const res = await authFetch(`products/${sku}`, getState);

            if (!res.ok) throw new Error(`Failed to fetch product ${sku}`);
            const p = await res.json();
            return {
                sku: p.SKU,
                name: p['Product Name'],
                price: Number(p.Price),
                costPrice: Number(p['Cost Price']),
                barcode: p.Barcode ?? '',
            };
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

// Add product
export const addProduct = createAsyncThunk<Product, Partial<Product>, { state: RootState }>(
    'products/add',
    async (product, { getState, rejectWithValue }) => {
        try {

            const res = await authFetch(`products/`, getState, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product),
            });
            if (!res.ok) throw new Error('Failed to add product');
            const p = await res.json();
            return {
                sku: p.SKU,
                name: p['Product Name'],
                price: Number(p.Price),
                costPrice: Number(p['Cost Price']),
                barcode: p.Barcode ?? '',
            };
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

// Update product
export const updateProduct = createAsyncThunk<Product, Product, { state: RootState }>(
    'products/update',
    async (product, { getState, rejectWithValue }) => {
        try {

            const res = await authFetch(`products/${product.sku}`, getState, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product),
            });
            if (!res.ok) throw new Error('Failed to update product');
            const p = await res.json();
            return {
                sku: p.SKU,
                name: p['Product Name'],
                price: Number(p.Price),
                costPrice: Number(p['Cost Price']),
                barcode: p.Barcode ?? '',
            };
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

// Delete product
export const deleteProduct = createAsyncThunk<string, string, { state: RootState }>(
    'products/delete',
    async (sku, { getState, rejectWithValue }) => {
        try {

            const res = await authFetch(`products/${sku}`, getState, {
                method: 'DELETE',
            });
            if (!res.ok) throw new Error('Failed to delete product');
            return sku;
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

// -----------------------
// ✅ Slice
// -----------------------
type ProductsState = {
    items: Product[];
    singleProduct: Product | null;
    loading: boolean;
    error: string | null;
};

const initialState: ProductsState = {
    items: [],
    singleProduct: null,
    loading: false,
    error: null,
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        builder
            // FETCH ALL
            .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => { state.loading = false; state.items = action.payload; })
            .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })

            // FETCH SINGLE
            .addCase(fetchProduct.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchProduct.fulfilled, (state, action: PayloadAction<Product>) => { state.loading = false; state.singleProduct = action.payload; })
            .addCase(fetchProduct.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })

            // ADD
            .addCase(addProduct.fulfilled, (state, action: PayloadAction<Product>) => { state.items.unshift(action.payload); })

            // UPDATE
            .addCase(updateProduct.fulfilled, (state, action: PayloadAction<Product>) => {
                const index = state.items.findIndex(p => p.sku === action.payload.sku);
                if (index !== -1) state.items[index] = action.payload;
            })

            // DELETE
            .addCase(deleteProduct.fulfilled, (state, action: PayloadAction<string>) => {
                state.items = state.items.filter(p => p.sku !== action.payload);
            });
    },
});

export default productsSlice.reducer;
