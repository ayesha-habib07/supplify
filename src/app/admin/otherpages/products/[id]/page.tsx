// 'use client'

// import { useParams, useRouter } from 'next/navigation'
// import { useSelector } from 'react-redux'
// import { RootState } from '../../../../redux/store'
// import { Product } from '../../../../../types/Product'
// import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
// import { Button } from '@/components/ui/button'
// import { useEffect, useState } from 'react'
// import { toast } from 'sonner'

// export default function ProductDetailPage() {
//     const router = useRouter()
//     const params = useParams()
//     const productId = params.id

//     const product = useSelector((state: RootState) =>
//         state.products.items.find((p) => p.id === productId)
//     )

//     // Optional: handle product not found
//     if (!product) {
//         return (
//             <div className="p-6 text-center">
//                 <h2 className="text-xl font-semibold">Product not found</h2>
//                 <Button className="mt-4" onClick={() => router.push('/admin/otherpages/products')}>
//                     Back to Products
//                 </Button>
//             </div>
//         )
//     }

//     return (
//         <div className="p-6">
//             <Button variant="outline" onClick={() => router.push('/admin/otherpages/products')}>
//                 Back to Products
//             </Button>

//             <Card className="mt-4 mx-auto">
//                 <CardHeader>
//                     <CardTitle>{product.name}</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-2">
//                     <p><strong>Barcode:</strong> {product.barcode}</p>
//                     <p><strong>Cost Price:</strong> {product.costPrice}</p>
//                     <p><strong>Selling Price:</strong> {product.sellingPrice}</p>
//                     <p><strong>Created At:</strong> {new Date(product.createdAt).toLocaleString()}</p>
//                     <p><strong>ID:</strong> {product.id}</p>
//                 </CardContent>
//             </Card>
//         </div>
//     )
// }




// 'use client'

// import { useParams } from 'next/navigation'
// import { useEffect, useState } from 'react'
// import { Product } from '../../../../../types/Product'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Button } from '@/components/ui/button'
// import { fetchProduct } from '../../../../redux/productSlice'
// import { useDispatch } from 'react-redux'
// import { AppDispatch } from '../../../../redux/store'

// export default function ProductDetailPage() {
//     const dispatch = useDispatch<AppDispatch>()
//     const params = useParams()
//     const sku = params.id

//     const [product, setProduct] = useState<Product | null>(null)
//     useEffect(() => {
//         dispatch(fetchProduct(sku as string));
//     }, [dispatch])
//     console.log('product', product);

//     if (!product) return <p>Loading...</p>

//     return (
//         <div className="max-w-xl mx-auto mt-8">
//             <Card>
//                 <CardHeader>
//                     <CardTitle>{product.name}</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-2">
//                     <p><strong>SKU:</strong> {product.sku}</p>
//                     <p><strong>Barcode:</strong> {product.barcode || 'N/A'}</p>
//                     <p><strong>Cost Price:</strong> ${product.costPrice}</p>
//                     <p><strong>Selling Price:</strong> ${product.price}</p>
//                     {/* <p><strong>Created At:</strong> {new Date(product?.createdAt).toLocaleString()}</p> */}

//                 </CardContent>
//             </Card>

//             <Button className="mt-4" onClick={() => window.history.back()}>
//                 Back
//             </Button>
//         </div>
//     )
// }




'use client'

import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import { Product } from '../../../../../types/Product'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { fetchProduct } from '../../../../../redux/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../../../../redux/store'

export default function ProductDetailPage() {
    const dispatch = useDispatch<AppDispatch>()
    const params = useParams()
    const sku = params.id

    const { singleProduct: product, loading, error } = useSelector(
        (state: RootState) => state.products
    )

    useEffect(() => {
        if (sku) dispatch(fetchProduct(sku as string))
    }, [dispatch, sku])

    if (loading) return <p>Loading...</p>
    if (error) return <p className="text-red-500">Error: {error}</p>
    if (!product) return <p>No product found</p>

    return (
        <div className="max-w-xl mx-auto mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>{product.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <p><strong>SKU:</strong> {product.sku}</p>
                    <p><strong>Barcode:</strong> {product.barcode || 'N/A'}</p>
                    <p><strong>Cost Price:</strong> ${product.costPrice}</p>
                    <p><strong>Selling Price:</strong> ${product.price}</p>
                    {/* <p><strong>Created At:</strong> {new Date(product.createdAt).toLocaleString()}</p> */}
                </CardContent>
            </Card>

            <Button className="mt-4" onClick={() => window.history.back()}>
                Back
            </Button>
        </div>
    )
}
