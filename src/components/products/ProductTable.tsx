'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Product } from '../../types/Product'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { Pencil, Trash2, ArrowUp, ArrowDown } from 'lucide-react'

type SortMode = 'recent' | 'name-asc' | 'name-desc'

type Props = {
    products: Product[]
    sortMode: SortMode
    setSortMode: (mode: SortMode) => void
    onEdit: (product: Product) => void
    onDelete: (id: string) => void
}

export default function ProductTable({
    products,
    sortMode,
    setSortMode,
    onEdit,
    onDelete,
}: Props) {
    const router = useRouter()
    //  Local state to track which product is pending deletion
    const [deleteId, setDeleteId] = useState<string | null>(null)

    if (products.length === 0) {
        return (
            <div className="text-muted-foreground text-center py-10">
                No products found
            </div>
        )
    }

    return (
        <>
            <div className="border rounded-lg overflow-x-auto">
                <Table>
                    <TableHeader className="bg-muted">
                        <TableRow>
                            <TableHead
                                className="cursor-pointer"
                                onClick={() =>
                                    setSortMode(
                                        sortMode === 'name-asc'
                                            ? 'name-desc'
                                            : 'name-asc'
                                    )
                                }
                            >
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="flex items-center justify-between cursor-pointer">
                                                <span>Name</span>

                                                <div className="flex leading-none">
                                                    <ArrowUp
                                                        className={`h-3 w-3 ${sortMode === 'name-asc'
                                                            ? 'text-foreground'
                                                            : 'text-muted-foreground'
                                                            }`}
                                                    />

                                                    <ArrowDown
                                                        className={`h-3 w-3 -mt-1 ${sortMode === 'name-desc'
                                                            ? 'text-foreground'
                                                            : 'text-muted-foreground'
                                                            }`}
                                                    />
                                                </div>
                                            </div>
                                        </TooltipTrigger>

                                        <TooltipContent side="top">
                                            {sortMode === 'recent'
                                                ? 'Click to sort A → Z'
                                                : sortMode === 'name-asc'
                                                    ? 'Sorted A → Z (Ascending)'
                                                    : 'Sorted Z → A (Descending)'}
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </TableHead>

                            <TableHead>Barcode</TableHead>
                            <TableHead>Cost</TableHead>
                            <TableHead>Selling</TableHead>
                            <TableHead>ID</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {products.map((p) => (
                            <TableRow key={p.sku}>
                                <TableCell>
                                    <Link href={`/admin/otherpages/products/${p.sku}`}>
                                        {p.name}
                                    </Link>
                                </TableCell>
                                <TableCell>
                                    <Link href={`/admin/otherpages/products/${p.sku}`}>
                                        {p.barcode}
                                    </Link></TableCell>
                                <TableCell>
                                    <Link href={`/admin/otherpages/products/${p.sku}`}>
                                        {p.costPrice}
                                    </Link></TableCell>
                                <TableCell>
                                    <Link href={`/admin/otherpages/products/${p.sku}`}>
                                        {p.price}
                                    </Link></TableCell>
                                <TableCell>
                                    <Link href={`/admin/otherpages/products/${p.sku}`}>
                                        {p.sku}
                                    </Link></TableCell>
                                <TableCell className="space-x-2">
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        onClick={() => onEdit(p)}
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        size="icon"
                                        variant="destructive"
                                        onClick={() => setDeleteId(p.sku)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* ✅ Delete confirmation modal */}
            <AlertDialog
                open={!!deleteId}
                onOpenChange={() => setDeleteId(null)}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete product?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                if (deleteId) onDelete(deleteId)
                                setDeleteId(null)
                            }}
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}
