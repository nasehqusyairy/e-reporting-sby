import type { ICategory, IExpense, ISubCategory } from "~/models/schema";

type Dataset = {
    categories: ICategory[]
    subcategories: ISubCategory[]
    expenses: IExpense[]
}
function buildTreeFromDataset(dataset: Dataset) {
    const { categories, subcategories, expenses } = dataset;

    // Group expenses by subcategory
    const expenseBySubcategory = {} as Record<string, { target: number, realization: number }>;
    expenses.forEach(exp => {
        const parts = exp.code.split('.')
        const subsId = `${parts[0]}.${parts[1]}`
        if (!expenseBySubcategory[subsId]) {
            expenseBySubcategory[subsId] = { target: 0, realization: 0 };
        }
        expenseBySubcategory[subsId].target += exp.target || 0;
        expenseBySubcategory[subsId].realization += exp.realization || 0;
    });

    // Group subcategories by category
    const subcategoryByCategory = {} as Record<string, (ISubCategory & { target: number, realization: number })[]>;
    subcategories.forEach(sub => {
        if (!subcategoryByCategory[sub.category_id]) {
            subcategoryByCategory[sub.category_id] = [];
        }

        const exp = expenseBySubcategory[sub.id] || { target: 0, realization: 0 };

        subcategoryByCategory[sub.category_id].push({
            ...sub,
            target: exp.target,
            realization: exp.realization
        });
    });

    // Build final tree by category
    const result = categories.map(cat => {
        const subs = subcategoryByCategory[cat.id] || [];
        const totalTarget = subs.reduce((a, s) => a + s.target, 0);
        const totalRealization = subs.reduce((a, s) => a + s.realization, 0);

        return {
            id: cat.id,
            description: cat.description,
            target: totalTarget,
            realization: totalRealization,
            subcategories: subs
        };
    });

    return result;
}

export function compareDatasets(dataA: Dataset, dataB: Dataset) {
    return [
        buildTreeFromDataset(dataA),
        buildTreeFromDataset(dataB)
    ];
}

type Calculated = {
    id: string
    description: string
    target: number
    realization: number
}

type CalculatedCategory = Calculated & { subcategories: Calculated[] }

type ComparisonTable = Array<{
    code: string
    description: string
    from: number
    to: number
    diff: number
}>

export function mergeComparison(compareResult: ReturnType<typeof compareDatasets>) {
    const [treeA, treeB] = compareResult;

    const target: ComparisonTable = [];

    const realization: ComparisonTable = [];

    function percent(realization: number, target: number) {
        if (!target || target === 0) return 0;
        return (realization / target) * 100;
    }

    function pushRows(catA: CalculatedCategory, catB: CalculatedCategory) {
        // === CATEGORY ===
        const catFromPct = percent(catA.realization, catA.target);
        const catToPct = percent(catB.realization, catB.target);

        target.push({
            code: catA.id,
            description: catA.description,
            from: catA.target,
            to: catB.target,
            diff: catB.target - catA.target
        });

        realization.push({
            code: catA.id,
            description: catA.description,
            from: catFromPct,
            to: catToPct,
            diff: catToPct - catFromPct
        });

        // === SUBCATEGORIES ===
        const subsA = catA.subcategories;
        const subsB = catB.subcategories;

        for (const subA of subsA) {
            const subB = subsB.find(s => s.id === subA.id) || {
                target: 0,
                realization: 0
            };

            // Nominal target comparison (tetap)
            target.push({
                code: subA.id,
                description: subA.description,
                from: subA.target,
                to: subB.target,
                diff: subB.target - subA.target
            });

            // Persentase realisasi
            const fromPct = percent(subA.realization, subA.target);
            const toPct = percent(subB.realization, subB.target);

            realization.push({
                code: subA.id,
                description: subA.description,
                from: fromPct,
                to: toPct,
                diff: toPct - fromPct
            });
        }
    }


    // Asumsi kategori memiliki jumlah & ID yang sama di dataset A dan B
    for (let i = 0; i < treeA.length; i++) {
        pushRows(treeA[i], treeB[i]);
    }

    return {
        target,
        realization
    };
}

