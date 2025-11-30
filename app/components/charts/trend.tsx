import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "~/components/ui/chart";
import type { TrendTotalItem } from "~/lib/five-year-analysis";

export default ({ data }: { data: TrendTotalItem[] }) => {
    return (
        <ChartContainer
            config={{}}
            className="w-full h-[400px]"
        >
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data}>
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(val) => `${val / 1000000000}B`} />

                    <ChartTooltip content={<ChartTooltipContent />} />
                    <CartesianGrid />

                    <Legend />
                    <Bar dataKey={'Realisasi'} fill="var(--chart-1)" />
                    <Line type="monotone" dataKey={'Target'} />
                </ComposedChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
