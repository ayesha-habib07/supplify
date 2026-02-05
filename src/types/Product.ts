// export interface Product {
//     sku: string
//     name: string
//     price: number
//     costPrice: number
//     barcode?: string
//     createdAt: Date
// }




export interface Product {
    sku: string        // required
    name: string
    price: number
    costPrice: number
    barcode?: string
    createdAt?: Date
}
