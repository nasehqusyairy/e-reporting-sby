import { Activity, Expense, Program, SubCategory } from "~/.server/model";
import type { Route } from "./+types/categorial";
import { subcategoryTree } from "~/lib/subcategory-tree";
import DetailTable from "~/components/detail-table";
import { Card, CardContent } from "~/components/ui/card";
import { mastersContext } from "~/context";

export const loader = async ({ params, context }: Route.LoaderArgs) => {
    const year = Number(params.year);
    const category_id = params.categoryId;

    const { categoryLookup } = context.get(mastersContext)

    const subcategories = await SubCategory.query().where({ category_id }).get()
    const programs = await Program.query().where('subcategory_id', 'IN', subcategories.map(el => el.id)).where({ year }).get()
    const activities = await Activity.query().where('program_id', 'IN', programs.map(el => el.id)).where({ year }).get()
    const expenses = await Expense.query().where('activity_id', 'IN', activities.map(el => el.id)).where({ year }).get()

    return { category: categoryLookup[category_id], tree: subcategoryTree(subcategories, programs, activities, expenses) }
}

export default ({ loaderData, params }: any) => {

    return (
        <>
            <h1 className="text-xl">Pengeluaran <u className="capitalize">{loaderData.category.description}</u> Tahun <u>{params.year}</u></h1>
            <hr className="my-4" />
            <Card>
                <CardContent>
                    <DetailTable treeData={loaderData.tree} />
                </CardContent>
            </Card>

        </>
    )
}
