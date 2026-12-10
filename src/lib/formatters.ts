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

export function parseUtcDate(value: string): number {
    const match = /^(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|[+-]\d{2}:?\d{2})?$/.exec(value);
    if (!match) return NaN;

    const [, day, time, offset] = match;
    const date = new Date(day);
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== day) return NaN;
    if (!time) return offset ? NaN : date.getTime();
    return Date.parse(`${day}${time}${offset ?? "Z"}`);
}


export function formatCompactNumber(
    value: number
): string {

    return new Intl.NumberFormat("en",{
        notation: "compact",
        maximumFractionDigits:1 
      }).format(value)
}
