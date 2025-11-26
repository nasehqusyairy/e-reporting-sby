import { type LoaderFunctionArgs } from "react-router";
import { Expense, SubCategory } from "~/.server/model";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { mastersContext } from "~/context";
import { compareDatasets, mergeComparison } from "~/lib/compare-datasets";
import type { Route } from "./+types/compare";
import { useState } from "react";
import { toast } from "sonner";
import ComparisonTable from "~/components/comparison-table";
import { useSearchParams } from "react-router"


export async function loader({ request, context }: LoaderFunctionArgs) {
    const { years, categories } = context.get(mastersContext)
    const url = new URL(request.url)
    const from = url.searchParams.get('from')
    const to = url.searchParams.get('to')

    if (from && to) {

        if (from > to) {
            throw new Response('Bad Request', { status: 400 })
        }

        const subcategories = await SubCategory.query().get()
        return {
            years,
            from,
            to,
            comparationResult: mergeComparison(compareDatasets({
                categories,
                expenses: await Expense.query().where({ year: from }).get(),
                subcategories
            }, {
                categories,
                subcategories,
                expenses: await Expense.query().where({ year: to }).get(),
            }))
        }
    }

    return { years }
}

export default ({ loaderData: { years, from, to, comparationResult } }: Route.ComponentProps) => {

    const [yearToCompare, setYearToCompare] = useState<number>(Number(from));

    // Di dalam komponen Anda
    const [searchParams, setSearchParams] = useSearchParams()

    const onSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
        evt.preventDefault()
        const form = new FormData(evt.currentTarget)
        const to = Number(form.get('to'))

        if (!to || to < yearToCompare!) {
            toast.error('Input tidak valid. Silakan periksa kembali')
        } else {
            // Ambil nilai 'from' dari form atau gunakan nilai default
            const from = Number(form.get('from')) || yearToCompare!

            // Update search params
            const newSearchParams = new URLSearchParams(searchParams)
            newSearchParams.set('from', from.toString())
            newSearchParams.set('to', to.toString())

            setSearchParams(newSearchParams)
        }
    }

    return (
        <>
            <h1 className="text-xl">Perbandingan</h1>
            <hr className="my-4" />
            <Card className="mb-4">
                <CardContent>
                    <form className="gap-4 lg:grid grid-cols-5" onSubmit={onSubmit}>
                        <Select defaultValue={from} name="from" onValueChange={(val) => setYearToCompare(Number(val))}>
                            <SelectTrigger className="col-span-2 mb-4 lg:mb-0 w-full">
                                <SelectValue placeholder='Pilih Tahun' />
                            </SelectTrigger>
                            <SelectContent>
                                {years.map(el => (
                                    <SelectItem value={el.toString()} key={el}>{el}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select defaultValue={to} name="to">
                            <SelectTrigger className="col-span-2 mb-4 lg:mb-0 w-full">
                                <SelectValue placeholder='Pilih Tahun' />
                            </SelectTrigger>
                            <SelectContent>
                                {years.filter(el => yearToCompare ? el > yearToCompare : true).map(el => (
                                    <SelectItem value={el.toString()} key={el}>{el}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button type="submit" className="w-full">
                            Tampilkan
                        </Button>
                    </form>
                </CardContent>
            </Card>
            {comparationResult && (
                <ComparisonTable comparisonResult={comparationResult} fromLabel={from} toLabel={to} />
            )}
        </ >
    );
};
