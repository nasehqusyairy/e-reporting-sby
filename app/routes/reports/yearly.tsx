import { type LoaderFunction } from "react-router"
import { Expense, SubCategory } from "~/.server/model";
import YearlyProportion from "~/components/charts/yearly-proportion";
import { mastersContext } from "~/context";
import { accountsRealization } from "~/lib/realizations";
import type { ISubCategory } from "~/models/schema";

type RouteComponentProps = {
    loaderData: Record<string, any>[]
    params: any
}

export const loader: LoaderFunction = async ({ context, params }) => {
    const year = Number(params.year)

    const { years, categories } = context.get(mastersContext)

    const isHidden = !years.includes(year)

    if (isHidden) {
        throw new Response('Not Found', { status: 404 })
    }

    const expenses = await Expense.query().orderBy('code').where({ year }).get()

    const subcategories = await SubCategory.query().get()
    const subcategoryLookup = subcategories.reduce((prev, curr) => {
        if (!prev[curr.category_id]) {
            prev[curr.category_id] = {}
        }

        prev[curr.category_id][curr.id] = curr

        return prev
    }, {} as Record<string, Record<string, ISubCategory>>)

    return accountsRealization(categories, subcategoryLookup, expenses)
}

export default ({ loaderData, params }: RouteComponentProps) => {

    return (
        <>
            <h1 className="text-xl">Laporan Belanja Tahun {params.year}</h1>
            <hr className="my-4" />
            <div className="gap-4 grid lg:grid-cols-3">
                {loaderData.map((el, i) => (
                    <YearlyProportion key={i} href={`/reports/${params.year}/${el.account.id}`} title={el.account.description} proportion={el} />
                ))}
            </div>
        </>
    )
}
