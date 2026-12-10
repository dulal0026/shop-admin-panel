export function formatCurrency(
    value: number,
    currencyDisplay: "code" | "symbol" = "code"
): string {

    const prefix = currencyDisplay === "symbol" ? "৳" : "BDT";
    return `${prefix}${value.toLocaleString("en-BD",{
        maximumFractionDigits:2
    })}`
}

export function formatNumber(
    value: number
): string {
return value.toLocaleString("en-BD")
}


export function formatCompactNumber(
    value: number
): string {

    return new Intl.NumberFormat("en",{
        notation: "compact",
        maximumFractionDigits:1 
      }).format(value)
}
