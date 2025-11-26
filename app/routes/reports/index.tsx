import type { LoaderFunction } from "react-router";
import { mastersContext } from "~/context";
import type { IExpense } from "~/models/schema";
import { Expense } from "~/.server/model";
import YearlyProportion from "~/components/charts/yearly-proportion";
import { yearlyRealization } from "~/lib/realizations";

export const loader: LoaderFunction = async ({ context }) => {

    const { years, categoryLookup } = context.get(mastersContext)

    const expenses = await Expense.query().orderBy('code').where('year', 'IN', years).get()
    const yearlyExp = expenses.reduce((prev, curr) => {
        if (!prev[curr.year]) {
            prev[curr.year] = []
        }
        prev[curr.year].push(curr)
        return prev
    }, {} as Record<string, IExpense[]>)

    return yearlyRealization(years.sort((a, b) => b - a), categoryLookup, yearlyExp)
}

export default ({ loaderData }: { loaderData: Record<string, number>[] }) => {

    return (
        <>
            <h1 className="text-xl">Laporan Belanja</h1>
            <hr className="my-4" />
            <div className="gap-4 grid lg:grid-cols-3">
                {loaderData.map((el, i) => (
                    <YearlyProportion href={`/reports/${el.year}`} title={el.year.toString()} key={i} proportion={el} />
                ))}
            </div>
        </>
    );
};
