// 'use client'

// import Link from 'next/link'
// import { useState, useMemo, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { RootState, AppDispatch } from '../../../redux/store'

// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import ProductModal from '../../../../components/products/ProductModal'
// import ProductTable from '../../../../components/products/ProductTable'
// import { Product } from '../../../../types/Product'
// import { toast } from 'sonner'
// import { useGetProductsQuery, useAddProductMutation, useUpdateProductMutation, useDeleteProductMutation } from '../../../redux/productApi'

// type SortMode = 'recent' | 'name-asc' | 'name-desc'

// export default function ProductsPage() {
//     const dispatch = useDispatch<AppDispatch>()
//     const products = useSelector(
//         (state: RootState) => state.products.items
//     )



//     // UI-only state
//     const [open, setOpen] = useState(false)
//     const [editingProduct, setEditingProduct] =
//         useState<Product | null>(null)
//     const [search, setSearch] = useState('')
//     const [sortMode, setSortMode] =
//         useState<SortMode>('recent')
//     const [currentPage, setCurrentPage] = useState(1)

//     const ITEMS_PER_PAGE = 5

//     // 🔍 filter + sort (memoized)
//     const filteredProducts = useMemo(() => {
//         let list = products.filter((p) =>
//             p.name.toLowerCase().startsWith(search.toLowerCase())
//         )

//         if (sortMode === 'name-asc') {
//             list = [...list].sort((a, b) =>
//                 a.name.localeCompare(b.name)
//             )
//         }

//         if (sortMode === 'name-desc') {
//             list = [...list].sort((a, b) =>
//                 b.name.localeCompare(a.name)
//             )
//         }

//         return list
//     }, [products, search, sortMode])

//     const totalPages = Math.ceil(
//         filteredProducts.length / ITEMS_PER_PAGE
//     )

//     const paginatedProducts = filteredProducts.slice(
//         (currentPage - 1) * ITEMS_PER_PAGE,
//         currentPage * ITEMS_PER_PAGE
//     )

//     useEffect(() => {
//         setCurrentPage(1)
//     }, [search, sortMode])

//     // CRUD handlers
//     const handleAdd = (product: Product) => {
//         const exists = products.some(
//             (p) => p.barcode === product.barcode
//         )
//         if (exists) {
//             toast.error('Barcode already exists')
//             return
//         }

//         dispatch(addProduct(product))
//         toast.success('Product added')
//     }

//     const handleUpdate = (product: Product) => {
//         const exists = products.some(
//             (p) =>
//                 p.barcode === product.barcode &&
//                 p.id !== product.id
//         )
//         if (exists) {
//             toast.error('Barcode already exists')
//             return
//         }

//         dispatch(updateProduct(product))
//         toast.success('Product updated')
//         setEditingProduct(null)
//     }

//     const handleDelete = (id: string) => {
//         dispatch(deleteProduct(id))
//         toast.success('Product deleted')
//     }

//     return (
//         <div className="p-6 space-y-6">
//             <div className="flex items-center justify-between">
//                 <Input
//                     placeholder="Search product"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="max-w-sm"
//                 />

//                 <Button
//                     onClick={() => {
//                         setEditingProduct(null)
//                         setOpen(true)
//                     }}
//                 >
//                     Add Product
//                 </Button>
//             </div>

//             <ProductTable
//                 products={paginatedProducts}
//                 sortMode={sortMode}
//                 setSortMode={setSortMode}
//                 onEdit={(p) => {
//                     setEditingProduct(p)
//                     setOpen(true)
//                 }}
//                 onDelete={handleDelete}
//             />

//             {totalPages > 1 && (
//                 <div className="flex justify-end gap-3">
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         disabled={currentPage === 1}
//                         onClick={() =>
//                             setCurrentPage((p) => p - 1)
//                         }
//                     >
//                         Previous
//                     </Button>
//                     <span className="text-sm">
//                         Page {currentPage} of {totalPages}
//                     </span>
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         disabled={currentPage === totalPages}
//                         onClick={() =>
//                             setCurrentPage((p) => p + 1)
//                         }
//                     >
//                         Next
//                     </Button>
//                 </div>
//             )}

//             <ProductModal
//                 open={open}
//                 product={editingProduct ?? undefined}
//                 onClose={() => {
//                     setOpen(false)
//                     setEditingProduct(null)
//                 }}
//                 onSave={(product) => {
//                     if (editingProduct) handleUpdate(product)
//                     else handleAdd(product)
//                 }}
//             />
//         </div>
//     )
// }







// export default function ProductsPage() {
//     const {
//         data: products = [],
//         isLoading,
//         isError,
//         error,
//     } = useGetProductsQuery()

//     const [addProduct] = useAddProductMutation()
//     const [updateProduct] = useUpdateProductMutation()
//     const [deleteProduct] = useDeleteProductMutation()

//     // UI-only state
//     const [open, setOpen] = useState(false)
//     const [editingProduct, setEditingProduct] = useState<Product | null>(null)
//     const [search, setSearch] = useState('')
//     const [sortMode, setSortMode] = useState<SortMode>('recent')
//     const [currentPage, setCurrentPage] = useState(1)
//     const ITEMS_PER_PAGE = 5

//     const filteredProducts = useMemo(() => {
//         let list = products.filter((p) =>
//             p.name.toLowerCase().startsWith(search.toLowerCase())
//         )

//         if (sortMode === 'name-asc')
//             list = [...list].sort((a, b) => a.name.localeCompare(b.name))
//         if (sortMode === 'name-desc')
//             list = [...list].sort((a, b) => b.name.localeCompare(a.name))

//         return list
//     }, [products, search, sortMode])

//     const paginatedProducts = filteredProducts.slice(
//         (currentPage - 1) * ITEMS_PER_PAGE,
//         currentPage * ITEMS_PER_PAGE
//     )

//     const handleAdd = async (product: Product) => {
//         try {
//             await addProduct(product).unwrap()
//             toast.success('Product added')
//         } catch {
//             toast.error('Failed to add product')
//         }
//     }

//     const handleUpdate = async (product: Product) => {
//         try {
//             await updateProduct(product).unwrap()
//             toast.success('Product updated')
//             setEditingProduct(null)
//         } catch {
//             toast.error('Failed to update product')
//         }
//     }

//     const handleDelete = async (id: string) => {
//         try {
//             await deleteProduct(id).unwrap()
//             toast.success('Product deleted')
//         } catch {
//             toast.error('Failed to delete product')
//         }
//     }

//     if (isLoading) return <p>Loading...</p>

//     if (isError) {
//         console.error('API ERROR:', error)
//         return <p>Error fetching products!</p>
//     }

//     return (
//         <div className="p-6 space-y-6">
//             {/* Search + Add */}
//             <div className="flex items-center justify-between">
//                 <Input
//                     placeholder="Search product"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="max-w-sm"
//                 />

//                 <Button
//                     onClick={() => {
//                         setEditingProduct(null)
//                         setOpen(true)
//                     }}
//                 >
//                     Add Product
//                 </Button>
//             </div>

//             <ProductTable
//                 products={paginatedProducts}
//                 sortMode={sortMode}
//                 setSortMode={setSortMode}
//                 onEdit={(p) => {
//                     setEditingProduct(p)
//                     setOpen(true)
//                 }}
//                 onDelete={handleDelete}
//             />

//             <ProductModal
//                 open={open}
//                 product={editingProduct ?? undefined}
//                 onClose={() => {
//                     setOpen(false)
//                     setEditingProduct(null)
//                 }}
//                 onSave={(product) => {
//                     if (editingProduct) handleUpdate(product)
//                     else handleAdd(product)
//                 }}
//             />
//         </div>
//     )
// }

'use client'

import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../../../../redux/store'
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../../../../redux/productSlice'
import ProductTable from '../../../../components/products/ProductTable'
import ProductModal from '../../../../components/products/ProductModal'
import { Product } from '../../../../types/Product'
import { Button } from '@/components/ui/button'

type SortMode = 'recent' | 'name-asc' | 'name-desc'

export default function ProductsPage() {
    const dispatch = useDispatch<AppDispatch>()
    const { items: products, loading, error } = useSelector((state: RootState) => state.products)

    const [open, setOpen] = useState(false)
    const [editingProduct, setEditingProduct] = useState<Product | null>(null)
    const [sortMode, setSortMode] = useState<SortMode>('recent')

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch])

    const handleAdd = (product: Product) => dispatch(addProduct(product))
    const handleUpdate = (product: Product) => dispatch(updateProduct(product))
    const handleDelete = (sku: string) => dispatch(deleteProduct(sku))

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>

    return (
        <div className="p-6 space-y-6">
            {/* Add Product Button */}
            <div className="flex justify-end">
                <Button
                    onClick={() => {
                        setEditingProduct(null)
                        setOpen(true)
                    }}
                >
                    Add Product
                </Button>
            </div>

            {/* Product Table */}
            <ProductTable
                products={products}
                sortMode={sortMode}
                setSortMode={setSortMode}
                onEdit={(p) => {
                    setEditingProduct(p)
                    setOpen(true)
                }}
                onDelete={handleDelete}
            />



            {/* Product Modal */}
            <ProductModal
                open={open}
                product={editingProduct}
                onClose={() => setOpen(false)}
                onSave={(product) => {
                    if (editingProduct) handleUpdate(product)
                    else handleAdd(product)
                    setOpen(false)
                }}
            />
        </div>
    )
}
