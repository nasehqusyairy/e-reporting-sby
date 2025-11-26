import { Card, CardContent } from "~/components/ui/card";
import { Expense } from "~/.server/model";
import type { ICategory, IExpense } from "~/models/schema";
import TrendTable from "~/components/tables/trend";
import type { LoaderFunction } from "react-router";
import { mastersContext } from "~/context";
import { fiveYearAnalysis } from "~/lib/five-year-analysis";
import FiveYearsTrend from "~/components/charts/home/trend";
import FiveYearsAccountTrend from "~/components/charts/home/account-trend";
import AverageTrend from "~/components/charts/home/average-trend";
import TargetProportion from "~/components/charts/home/target-proportion";
import RealizationProportion from "~/components/charts/home/realization-proportion";
import Jumbotron from "~/components/jumbotron";

type LoaderData = {
    trendTotal: any
    trendByCategory: any
    differenceTable: any
    percentageTrend: any
    proportionTarget: any
    proportionRealization: any
    categories: ICategory[]
}

export const loader: LoaderFunction = async ({ context }) => {

    const { years, categoryLookup, categories } = context.get(mastersContext)

    const expenses = await Expense.query().orderBy('code').where('year', 'IN', years).get()
    const yearlyExp = expenses.reduce((prev, curr) => {
        if (!prev[curr.year]) {
            prev[curr.year] = []
        }
        prev[curr.year].push(curr)
        return prev
    }, {} as Record<string, IExpense[]>)

    return { ...fiveYearAnalysis(years, yearlyExp, categoryLookup), categories }
}

export default ({ loaderData }: { loaderData: LoaderData }) => {
    return (
        <>
            <Jumbotron />
            <Card className="mb-4" id="trends">
                <CardContent>
                    <div className="gap-4 lg:grid lg:grid-cols-2">
                        <div className="mb-4">
                            <h2 className="mb-4 lg:mb-16 text-lg">Kebutuhan dan Capaian Tiap Tahun</h2>
                            <FiveYearsTrend data={loaderData.trendTotal} />
                        </div>
                        <div>
                            <h2 className="text-lg">Kebutuhan dan Capaian Tiap Akun</h2>
                            <FiveYearsAccountTrend categories={loaderData.categories} data={loaderData.trendByCategory} />
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card className="mb-4">
                <CardContent>
                    <TrendTable data={loaderData.differenceTable} />
                </CardContent>
            </Card>
            <Card className="mb-4">
                <CardContent>
                    <h2 className="mb-4 text-lg">Rata-rata Capaian</h2>
                    <AverageTrend categories={loaderData.categories} data={loaderData.percentageTrend} />
                </CardContent>
            </Card>
            <Card>
                <CardContent>
                    <div className="gap-4 lg:grid grid-cols-2">
                        <div className="mb-4">
                            <h2 className="mb-4 text-lg">Proporsi Kebutuhan</h2>
                            <TargetProportion categories={loaderData.categories} data={loaderData.proportionTarget} />
                        </div>
                        <div>
                            <h2 className="mb-4 text-lg">Proporsi Capaian</h2>
                            <RealizationProportion categories={loaderData.categories} data={loaderData.proportionRealization} />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </ >
    );
};
