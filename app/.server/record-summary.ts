import type { IExpense } from "~/models/schema"

export const recordSummary = (prev: Record<string, number>, curr: IExpense, categoryLookup: Record<string, string>) => {
    prev.remaining += curr.target
    prev.realization += curr.realization
    prev.target += curr.target


    const catDesc = categoryLookup[curr.code.at(0)!]

    if (!prev[catDesc]) {
        prev[catDesc] = 0
    }

    prev[catDesc] += curr.realization
    prev.remaining -= curr.realization

    return prev
}