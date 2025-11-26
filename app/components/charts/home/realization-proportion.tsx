import { Bar, CartesianGrid, ComposedChart, Legend, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "~/components/ui/chart";
import type { ProportionItem } from "~/lib/five-year-analysis";
import type { ICategory } from "~/models/schema";

export default ({ data, categories }: { data: ProportionItem[], categories: ICategory[] }) => {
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
                    {[...categories, { description: 'Sisa' }].map((el, i) => (
                        <Bar dataKey={el.description} stackId={'a'} fill={`var(--chart-${i + 1})`} />
                    ))}
                    <ReferenceLine
                        y={100}
                        stroke="var(--muted-foreground)"
                        strokeDasharray="5 5"
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
