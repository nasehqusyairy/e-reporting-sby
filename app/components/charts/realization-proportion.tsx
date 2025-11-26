import { Bar, CartesianGrid, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart";

type Props = {
    data: Record<string, number>[]
}

export default ({ data }: Props) => {

    // Ambil nama kategori dari key selain "year"
    const exclude = [
        'year',
        'target',
        'realization',
        'percent',
        'remaining',
        'average',
        'Rata-rata'
    ];

    const categories = Object.keys(data[0]).filter(key => !exclude.includes(key));

    return (
        <ChartContainer config={{}} className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data}>
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(v) => `${v}%`} />

                    <ChartTooltip content={<ChartTooltipContent />} />
                    <CartesianGrid />

                    <Legend />

                    {categories.map((cat, index) => (
                        <Bar
                            key={cat}
                            dataKey={cat}
                            stackId="a"
                            fill={`var(--chart-${index + 1})`}
                        />
                    ))}
                    <Line type={"monotone"} dataKey={'Rata-rata'} />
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
