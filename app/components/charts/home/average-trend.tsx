import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "~/components/ui/chart";
import type { PercentageTrendItem } from "~/lib/five-year-analysis";
import type { ICategory } from "~/models/schema";

export default ({ data, categories }: { data: PercentageTrendItem[], categories: ICategory[] }) => {
    return (
        <ChartContainer
            config={{}}
            className="w-full h-[400px]"
        >
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data}>
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(val) => `${val}%`} />

                    <ChartTooltip content={<ChartTooltipContent />} />
                    <CartesianGrid />

                    <Legend />
                    {categories.map((el, i) => (
                        <Bar dataKey={el.description} fill={`var(--chart-${i + 1})`} />
                    ))}
                    <Line type="monotone" dataKey={'Rata-rata'} />
                </ComposedChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
