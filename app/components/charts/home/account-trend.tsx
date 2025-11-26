import { useState } from "react";
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "~/components/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import type { TrendCategoryData } from "~/lib/five-year-analysis";
import type { ICategory } from "~/models/schema";

export default ({ data, categories }: { data: TrendCategoryData, categories: ICategory[] }) => {

    const [category, setCategory] = useState<string>('all');

    const fixedData = category !== 'all' ? data[category] : data.realization

    return (
        <div>
            <Select value={category} onValueChange={(val) => setCategory(val)}>
                <SelectTrigger className="my-4">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value={'all'}>Capaian Semua Akun</SelectItem>
                    {categories.map(el => (
                        <SelectItem value={el.description} key={el.id}>{el.description}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <ChartContainer
                config={{}}
                className="w-full h-[400px]"
            >
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={fixedData}>
                        <XAxis dataKey="year" />
                        <YAxis tickFormatter={(val) => `${val / 1000000000}B`} />

                        <ChartTooltip content={<ChartTooltipContent />} />
                        <CartesianGrid />

                        <Legend />
                        {category !== 'all' ? (
                            <Bar dataKey={'Realisasi'} fill="var(--chart-1)" />
                        ) : categories.map((el, i) => (
                            <Bar dataKey={el.description} fill={`var(--chart-${i + 1})`} />
                        ))}

                        {category !== 'all' && <Line type="monotone" dataKey={'Target'} />}
                    </ComposedChart>
                </ResponsiveContainer>
            </ChartContainer>
        </div>
    );
}
