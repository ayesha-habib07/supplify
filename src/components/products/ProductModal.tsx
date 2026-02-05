// 'use client'

// import { useEffect, useState } from 'react'
// import { Product } from '../../types/Product'
// import {
//     validateBarcode,
//     validatePrices,
// } from '../../lib/validators/product'

// import {
//     Dialog,
//     DialogContent,
//     DialogHeader,
//     DialogTitle,
//     DialogFooter,
// } from '@/components/ui/dialog'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { toast } from 'sonner'
// import { cn } from '../../lib/utils'



// interface Props {
//     open: boolean
//     onClose: () => void
//     product?: Product | null
//     onSave: (product: Product) => void
// }

// interface ProductData {
//     sku: string
//     name: string
//     barcode: string
//     costPrice: string
//     sellingPrice: string
// }

// const emptyForm: ProductData = {
//     sku: '',
//     name: '',
//     barcode: '',
//     costPrice: '',
//     sellingPrice: '',
// }

// export default function ProductModal({ open, onClose, product, onSave }: Props) {
//     const [form, setForm] = useState<ProductData>(emptyForm)
//     const [errors, setErrors] = useState<Partial<Record<keyof ProductData, string>>>({})

//     const isEditMode = Boolean(product)

//     useEffect(() => {
//         if (!open) return

//         if (product) {
//             setForm({
//                 sku: product.sku,
//                 name: product.name,
//                 barcode: product.barcode,
//                 costPrice: String(product.costPrice),
//                 sellingPrice: String(product.price),
//             })
//         } else {
//             setForm(emptyForm)
//         }

//         setErrors({})
//     }, [open, product])

//     // --------------------- VALIDATION ---------------------
//     const validate = () => {
//         const newErrors: Partial<Record<keyof ProductData, string>> = {}

//         if (!form.name.trim()) newErrors.name = 'Name is required'
//         else if (form.name.length > 50) newErrors.name = 'Max 50 characters allowed'

//         // if (!form.barcode.trim()) newErrors.barcode = 'Barcode is required'
//         // else if (!/^\d+$/.test(form.barcode)) newErrors.barcode = 'Digits only'
//         // else if (![12, 13].includes(form.barcode.length)) newErrors.barcode = 'Must be 12 or 13 digits'

//         if (!form.costPrice) newErrors.costPrice = 'Cost price required'
//         else if (Number(form.costPrice) <= 0) newErrors.costPrice = 'Must be greater than 0'

//         if (!form.sellingPrice) newErrors.sellingPrice = 'Selling price required'
//         else if (Number(form.sellingPrice) <= Number(form.costPrice))
//             newErrors.sellingPrice = 'Selling price must be greater than cost price'

//         setErrors(newErrors)
//         return Object.keys(newErrors).length === 0
//     }

//     // --------------------- SUBMIT ---------------------
//     const handleSubmit = () => {
//         if (!validate()) return

//         const productData: Product = {
//             sku: product?.sku ?? crypto.randomUUID(),
//             name: form.name.trim(),
//             barcode: form.barcode.trim(),
//             costPrice: Number(form.costPrice),
//             price: Number(form.sellingPrice),
//             createdAt: product?.createdAt ?? new Date(),
//         }

//         onSave(productData)
//         onClose()
//         setForm(emptyForm)
//         setErrors({})
//     }

//     return (
//         <Dialog open={open} >
//             <DialogContent>
//                 <DialogHeader>
//                     <DialogTitle>{isEditMode ? 'Edit Product' : 'Add Product'}</DialogTitle>
//                 </DialogHeader>

//                 <div className="space-y-3">

//                     {/* NAME */}
//                     <div>
//                         <Input
//                             placeholder="Product Name"
//                             value={form.name}
//                             onChange={(e) => setForm({ ...form, name: e.target.value })}
//                             className={cn(
//                                 errors.name && 'border-red-500 focus-visible:ring-red-500',
//                                 !errors.name && form.name && 'border-green-500 focus-visible:ring-green-500'
//                             )}
//                         />
//                         {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
//                     </div>

//                     {/* BARCODE */}
//                     <div>
//                         <Input
//                             placeholder="Barcode (12–13 digits)"
//                             value={form.barcode}
//                             onChange={(e) => setForm({ ...form, barcode: e.target.value.replace(/\D/g, '') })}
//                             className={cn(
//                                 errors.barcode && 'border-red-500 focus-visible:ring-red-500',
//                                 !errors.barcode && form.barcode && 'border-green-500 focus-visible:ring-green-500'
//                             )}
//                         />
//                         {errors.barcode && <p className="text-sm text-red-500 mt-1">{errors.barcode}</p>}
//                     </div>

//                     {/* COST PRICE */}
//                     <div>
//                         <Input
//                             type="number"
//                             placeholder="Cost Price"
//                             value={form.costPrice}
//                             onChange={(e) => setForm({ ...form, costPrice: e.target.value })}
//                             className={cn(
//                                 errors.costPrice && 'border-red-500 focus-visible:ring-red-500',
//                                 !errors.costPrice && form.costPrice && 'border-green-500 focus-visible:ring-green-500'
//                             )}
//                         />
//                         {errors.costPrice && <p className="text-sm text-red-500 mt-1">{errors.costPrice}</p>}
//                     </div>

//                     {/* SELLING PRICE */}
//                     <div>
//                         <Input
//                             type="number"
//                             placeholder="Selling Price"
//                             value={form.sellingPrice}
//                             onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })}
//                             className={cn(
//                                 errors.sellingPrice && 'border-red-500 focus-visible:ring-red-500',
//                                 !errors.sellingPrice && form.sellingPrice && 'border-green-500 focus-visible:ring-green-500'
//                             )}
//                         />
//                         {errors.sellingPrice && <p className="text-sm text-red-500 mt-1">{errors.sellingPrice}</p>}
//                     </div>
//                 </div>

//                 <DialogFooter>
//                     <Button onClick={handleSubmit} className="w-full">
//                         {isEditMode ? 'Update Product' : 'Add Product'}
//                     </Button>
//                 </DialogFooter>
//             </DialogContent>
//         </Dialog>
//     )
// }




'use client'

import { useEffect, useState } from 'react'
import { Product } from '../../types/Product'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '../../lib/utils'
import { toast } from 'sonner'

interface Props {
    open: boolean
    onClose: () => void
    product?: Product | null
    onSave: (product: Product) => void
}

interface ProductData {
    name: string
    barcode: string
    costPrice: string
    sellingPrice: string
}

const emptyForm: ProductData = {
    name: '',
    barcode: '',
    costPrice: '',
    sellingPrice: '',
}

export default function ProductModal({ open, onClose, product, onSave }: Props) {
    const [form, setForm] = useState<ProductData>(emptyForm)
    const [errors, setErrors] = useState<Partial<Record<keyof ProductData, string>>>({})

    const isEditMode = Boolean(product)

    useEffect(() => {
        if (!open) return

        if (product) {
            setForm({
                name: product.name,
                barcode: product.barcode || '',
                costPrice: String(product.costPrice),
                sellingPrice: String(product.price),
            })
        } else {
            setForm(emptyForm)
        }

        setErrors({})
    }, [open, product])

    // --------------------- VALIDATION ---------------------
    const validate = () => {
        const newErrors: Partial<Record<keyof ProductData, string>> = {}

        if (!form.name.trim()) newErrors.name = 'Name is required'
        else if (form.name.length > 50) newErrors.name = 'Max 50 characters allowed'

        // Optional barcode validation
        // if (!form.barcode.trim()) newErrors.barcode = 'Barcode is required'

        if (!form.costPrice) newErrors.costPrice = 'Cost price required'
        else if (Number(form.costPrice) <= 0) newErrors.costPrice = 'Must be greater than 0'

        if (!form.sellingPrice) newErrors.sellingPrice = 'Selling price required'
        else if (Number(form.sellingPrice) <= Number(form.costPrice))
            newErrors.sellingPrice = 'Selling price must be greater than cost price'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    // --------------------- SUBMIT ---------------------
    const handleSubmit = () => {
        if (!validate()) return

        let productData: Product

        if (isEditMode && product) {
            // EDIT mode: keep SKU and createdAt
            productData = {
                ...product,
                name: form.name.trim(),
                barcode: form.barcode.trim() || '',
                costPrice: Number(form.costPrice),
                price: Number(form.sellingPrice),
            }
        } else {
            // ADD mode: backend will generate SKU, temporary '' for TS
            productData = {
                sku: '', // placeholder, backend replaces
                name: form.name.trim(),
                barcode: form.barcode.trim() || '',
                costPrice: Number(form.costPrice),
                price: Number(form.sellingPrice),
                createdAt: new Date(),
            }
        }

        onSave(productData)
        onClose()
        setForm(emptyForm)
        setErrors({})
        toast.success(isEditMode ? 'Product updated!' : 'Product added!')
    }

    return (
        <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{isEditMode ? 'Edit Product' : 'Add Product'}</DialogTitle>
                </DialogHeader>

                <div className="space-y-3">
                    {/* NAME */}
                    <div>
                        <Input
                            placeholder="Product Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className={cn(
                                errors.name && 'border-red-500 focus-visible:ring-red-500',
                                !errors.name && form.name && 'border-green-500 focus-visible:ring-green-500'
                            )}
                        />
                        {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    {/* BARCODE */}
                    <div>
                        <Input
                            placeholder="Barcode (optional)"
                            value={form.barcode}
                            onChange={(e) => setForm({ ...form, barcode: e.target.value.replace(/\D/g, '') })}
                            className={cn(
                                errors.barcode && 'border-red-500 focus-visible:ring-red-500',
                                !errors.barcode && form.barcode && 'border-green-500 focus-visible:ring-green-500'
                            )}
                        />
                        {errors.barcode && <p className="text-sm text-red-500 mt-1">{errors.barcode}</p>}
                    </div>

                    {/* COST PRICE */}
                    <div>
                        <Input
                            type="number"
                            placeholder="Cost Price"
                            value={form.costPrice}
                            onChange={(e) => setForm({ ...form, costPrice: e.target.value })}
                            className={cn(
                                errors.costPrice && 'border-red-500 focus-visible:ring-red-500',
                                !errors.costPrice && form.costPrice && 'border-green-500 focus-visible:ring-green-500'
                            )}
                        />
                        {errors.costPrice && <p className="text-sm text-red-500 mt-1">{errors.costPrice}</p>}
                    </div>

                    {/* SELLING PRICE */}
                    <div>
                        <Input
                            type="number"
                            placeholder="Selling Price"
                            value={form.sellingPrice}
                            onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })}
                            className={cn(
                                errors.sellingPrice && 'border-red-500 focus-visible:ring-red-500',
                                !errors.sellingPrice && form.sellingPrice && 'border-green-500 focus-visible:ring-green-500'
                            )}
                        />
                        {errors.sellingPrice && <p className="text-sm text-red-500 mt-1">{errors.sellingPrice}</p>}
                    </div>
                </div>

                <DialogFooter>
                    <Button onClick={handleSubmit} className="w-full">
                        {isEditMode ? 'Update Product' : 'Add Product'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

