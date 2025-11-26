import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart";

export default function StackedBelanjaChart({ data }: { data: any[] }) {

    // Ambil nama kategori dari key selain "year"
    const exclude = [
        'year',
        'target',
        'Target',
        'realization',
        'remaining'
    ];

    const categories = Object.keys(data[0]).filter(key => !exclude.includes(key));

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
                    {categories.map((cat, index) => (
                        <Bar
                            key={cat}
                            dataKey={cat}
                            stackId="a"
                            fill={`var(--chart-${index + 1})`}
                        />
                    ))}
                    <Line type="monotone" dataKey={'Target'} />
                </ComposedChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
