export function validateBarcode(barcode: string): boolean {
    return /^[0-9]{12,13}$/.test(barcode)
}

export function validatePrices(
    costPrice: number,
    sellingPrice: number
): boolean {
    return sellingPrice >= costPrice
}
