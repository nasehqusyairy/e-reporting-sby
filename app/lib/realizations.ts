import type { ICategory, IExpense, ISubCategory } from "~/models/schema";

export function yearlyRealization(years: number[], categoryLookup: Record<string, ICategory>, yearlyExpense: Record<string, IExpense[]>) {
    const results = [];

    for (const year of years) {
        const expenses = yearlyExpense[year] || [];
        const row = { year } as Record<string, number>;

        row['Belum Terealisasi'] = 0
        // Inisialisasi setiap akun dengan 0
        for (const catId in categoryLookup) {
            const name = categoryLookup[catId].description;
            row[name] = 0;
        }

        row.total = 0
        row.target = 0
        // Proses setiap expense
        for (const exp of expenses) {
            const catId = exp.code.split(".")[0]; // kategori = segmen pertama
            const name = categoryLookup[catId]?.description;
            if (!name) continue; // abaikan jika tidak ada di lookup
            row[name] += exp.realization || 0;
            row.total += exp.realization || 0;
            row.target += exp.target || 0;
            row['Belum Terealisasi'] += exp.target - exp.realization || 0
        }

        row['Belum Terealisasi'] = row['Belum Terealisasi'] < 0 ? 0 : row['Belum Terealisasi']

        results.push(row);
    }

    return results;
}

export function accountsRealization(
    categories: ICategory[],
    subcategoryLookup: Record<string, Record<string, ISubCategory>>,
    expenses: IExpense[]
): Record<string, any>[] {
    const results: Record<string, any>[] = [];

    for (const category of categories) {
        // subkategori untuk akun ini
        const subLookup = subcategoryLookup[category.id];

        // row hasil untuk satu akun
        const row: Record<string, any> = { account: category, total: 0, 'Belum Terealisasi': 0, target: 0 };

        // jumlahkan realisasi per subakun berdasarkan dua segmen pertama dari code
        for (const exp of expenses) {
            const parts = exp.code.split('.');
            const subCode = `${parts[0]}.${parts[1]}`

            if (subLookup[subCode]) {
                const subName = subLookup[subCode].description;
                row[subName] = (row[subName] || 0) + (exp.realization || 0);
                row.total += row[subName]
                row.target += exp.target
                row['Belum Terealisasi'] += exp.target - exp.realization || 0
            }
        }

        row['Belum Terealisasi'] = row['Belum Terealisasi'] < 0 ? 0 : row['Belum Terealisasi']

        results.push(row);
    }

    return results;
}
