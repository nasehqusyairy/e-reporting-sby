import type { ICategory, IExpense } from "~/models/schema";

export const yearProportion = (
    categories: ICategory[],
    expenses: IExpense[],
    subcategoryLookup: Record<string, string>,
) => {
    const output = {} as Record<string, any>
    const subcatCount = Object.keys(subcategoryLookup).length;
    output.target = 0

    const expenseLookup = expenses.reduce((prev, curr) => {
        const catCode = curr.code.at(0)!
        if (!prev[catCode]) {
            prev[catCode] = []
        }
        prev[catCode].push(curr)
        return prev
    }, {} as Record<string, IExpense[]>)

    for (const category of categories) {

        const record = expenseLookup[category.id].reduce((prev, curr) => {
            const subcatDesc = subcategoryLookup[`${category.id}.${curr.code.split('.')[1]}`].replace('Belanja ', '')
            output.target += curr.target
            prev.target += curr.target
            prev.remaining += curr.target
            if (!prev[subcatDesc]) {
                prev[subcatDesc] = 0
            }
            prev[subcatDesc] += curr.realization

            prev.realization += curr.realization
            prev.remaining -= curr.realization

            return prev
        }, {
            'Belum Terealisasi': 0,
            realization: 0,
            remaining: 0,
            target: 0,
            average: 0,
            category
        } as Record<string, any>)

        // Hitung proporsi kategori
        for (const key in record) {
            if (key !== 'target' && key !== 'realization' && key !== 'average' && key !== 'category') {
                if (key !== 'remaining') {
                    record.average += record[key];
                }
            }
        }

        record.average = record.average / subcatCount;
        record['Belum Terealisasi'] = record.remaining < 0 ? 0 : record.remaining;


        output[category.id] = record
    }

    return output;
};
