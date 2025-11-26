import type { IExpense } from "~/models/schema"
import { recordSummary } from "./record-summary"

type YearsProportionRequirements = {
    years: number[],
    yearlyExp: Record<string, IExpense[]>,
    categoryLookup: Record<string, string>
}

export const yearsProportion = ({ years, yearlyExp, categoryLookup }: YearsProportionRequirements) => {
    const catCount = Object.keys(categoryLookup).length
    const proportions: Record<string, number>[] = []
    const trends: Record<string, number>[] = []
    const average: Record<string, number>[] = []

    for (const year of years) {

        const currExp = yearlyExp[year.toString()]

        const trend = {
            realization: 0,
            remaining: 0,
            target: 0,
            year
        } as Record<string, number>

        const record = currExp.reduce((prev, curr) => {
            prev.target += curr.target

            const catDesc = categoryLookup[curr.code.at(0)!]

            if (!prev[catDesc]) {
                prev[catDesc] = 0
            }

            prev[catDesc] += curr.target
            prev.realization += curr.realization
            recordSummary(trend, curr, categoryLookup)
            return prev
        }, {
            realization: 0,
            remaining: 0,
            target: 0,
            average: 0,
            year
        } as Record<string, number>)

        const percentages: number[] = []
        const percent: Record<string, number> = {}

        for (const key in record) {
            if (key !== 'year' && key !== 'target' && key !== 'realization' && key !== 'average' && key !== 'remaining') {

                const catPercent = (trend[key] / (record[key] < 1 ? 1 : record[key])) * 100
                percentages.push(catPercent)
                percent[key] = catPercent
                record[key] = (record[key] / record.target) * 100
                // if (key !== 'remaining') {
                //     record.average += record[key]
                // }
            }
        }

        average.push({
            ...percent,
            'Rata-rata Efektivitas': percentages.reduce((prev, curr) => prev + curr, 0) / percentages.length,
            year
        })


        // record.average = record.average / catCount
        record.percent = (record.realization / record.target) * 100
        // record['Belum Terealisasi'] = record.remaining < 0 ? 0 : record.remaining
        // record['Rata-rata'] = record.average

        trend['Target'] = trend.target

        proportions.push(record)
        trends.push(trend)
    }
    return {
        proportions,
        trends,
        average
    }
}