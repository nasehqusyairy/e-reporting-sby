import type { ICategory, IExpense } from "~/models/schema";

export interface TrendTotalItem {
    year: number;
    Target: number;
    Realisasi: number;
}

export interface TrendCategoryData {
    realization: Array<{
        year: number;
        [accountName: string]: number | string;
    }>;
    [accountName: string]: any;
}

export interface DifferenceTableItem {
    year: number;
    target: number;
    realization: number;
    percent: number;
}

export interface PercentageTrendItem {
    year: number;
    [category: string]: number;
}

export interface ProportionItem {
    year: number;
    [category: string]: number;
}

export function fiveYearAnalysis(
    years: number[],
    yearlyExpenses: Record<string, IExpense[]>,
    categoryLookup: Record<string, ICategory>
) {
    // Initialize all result arrays
    const trendTotal: TrendTotalItem[] = [];
    const trendByCategory: TrendCategoryData = { realization: [] };
    const differenceTable: DifferenceTableItem[] = [];
    const percentageTrend: PercentageTrendItem[] = [];
    const proportionTarget: ProportionItem[] = [];
    const proportionRealization: ProportionItem[] = [];

    const categories = Object.values(categoryLookup);

    // Initialize category structure once
    categories.forEach(cat => {
        trendByCategory[cat.description] = [];
    });

    // Single loop through all years
    years.forEach(year => {
        const expenses = yearlyExpenses[year.toString()] || [];

        // Calculate year totals once
        const totalTarget = sum(expenses.map(x => x.target));
        const totalRealization = sum(expenses.map(x => x.realization));

        // Process all categories data at once
        const categoryResults = processAllCategories(expenses, categories);

        // Build all outputs for this year using pre-processed category data
        buildAllOutputsForYear(
            year,
            totalTarget,
            totalRealization,
            categoryResults,
            categories,
            {
                trendTotal,
                trendByCategory,
                differenceTable,
                percentageTrend,
                proportionTarget,
                proportionRealization
            }
        );
    });

    return {
        trendTotal,
        trendByCategory,
        differenceTable,
        percentageTrend,
        proportionTarget,
        proportionRealization,
    };
}

/* ----------------------------- CORE PROCESSING ----------------------------- */

interface CategoryResult {
    target: number;
    realization: number;
    percentage: number;
}

interface AllCategoryResults {
    [categoryDesc: string]: CategoryResult;
}

interface AllResults {
    trendTotal: TrendTotalItem[];
    trendByCategory: TrendCategoryData;
    differenceTable: DifferenceTableItem[];
    percentageTrend: PercentageTrendItem[];
    proportionTarget: ProportionItem[];
    proportionRealization: ProportionItem[];
}

function processAllCategories(expenses: IExpense[], categories: ICategory[]): AllCategoryResults {
    const results: AllCategoryResults = {};

    categories.forEach(cat => {
        const expensesInCat = expenses.filter(
            e => getCategoryIdFromCode(e.code) === cat.id.toString()
        );

        const target = sum(expensesInCat.map(x => x.target));
        const realization = sum(expensesInCat.map(x => x.realization));
        const percentage = target ? (realization / target) * 100 : 0;

        results[cat.description] = {
            target,
            realization,
            percentage
        };
    });

    return results;
}

function buildAllOutputsForYear(
    year: number,
    totalTarget: number,
    totalRealization: number,
    categoryResults: AllCategoryResults,
    categories: ICategory[],
    results: AllResults
): void {
    // 1. Build Trend Total
    results.trendTotal.push({
        year,
        Target: totalTarget,
        Realisasi: totalRealization,
    });

    // 2. Build Difference Table
    const effectiveness = totalTarget ? (totalRealization / totalTarget) * 100 : 0;
    results.differenceTable.push({
        year,
        target: totalTarget,
        realization: totalRealization,
        percent: effectiveness
    });

    // Initialize rows for other outputs
    const realizationRow: any = { year };
    const percentageRow: PercentageTrendItem = { year };
    const proportionTargetRow: ProportionItem = { year };
    const proportionRealizationRow: ProportionItem = { year };

    const percentages: number[] = [];

    // Process all categories data in one pass
    categories.forEach(cat => {
        const desc = cat.description;
        const data = categoryResults[desc];

        // Trend Category - Realization row
        realizationRow[desc] = data.realization;

        // Trend Category - Per category data
        results.trendByCategory[desc].push({
            year,
            Target: data.target,
            Realisasi: data.realization
        });

        // Percentage Trend
        percentageRow[desc] = data.percentage;
        percentages.push(data.percentage);

        // Proportion Target
        proportionTargetRow[desc] = totalTarget ? (data.target / totalTarget) * 100 : 0;

        // Proportion Realization
        proportionRealizationRow[desc] = totalTarget ? (data.realization / totalTarget) * 100 : 0;
    });

    // Finalize rows
    results.trendByCategory.realization.push(realizationRow);

    percentageRow["Rata-rata"] = percentages.length > 0 ? sum(percentages) / percentages.length : 0;
    results.percentageTrend.push(percentageRow);

    results.proportionTarget.push(proportionTargetRow);

    proportionRealizationRow["Sisa"] = totalTarget ?
        Math.max(0, ((totalTarget - totalRealization) / totalTarget) * 100) : 0;
    results.proportionRealization.push(proportionRealizationRow);
}

/* ----------------------------- HELPERS ----------------------------- */

function getCategoryIdFromCode(code: string): string {
    return code.split('.')[0];
}

function sum(arr: number[]): number {
    return arr.reduce((a, b) => a + b, 0);
}