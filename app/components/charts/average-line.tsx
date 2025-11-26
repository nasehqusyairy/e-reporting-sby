import { Bar, CartesianGrid, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart";

export default ({ data }: { data: Record<string, number>[] }) => {

    const categories = Object.keys(data[0]).filter(key => ![
        'Rata-rata Efektivitas',
        'year'
    ].includes(key));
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

                    {categories.map((cat, index) => (
                        <Bar
                            key={cat}
                            dataKey={cat}
                            fill={`var(--chart-${index + 1})`}
                        />
                    ))}
                    <ReferenceLine
                        y={100}
                        stroke="var(--muted-foreground)"
                        strokeDasharray="5 5"
                    />

                    <Legend />
                    <Line type="monotone" dataKey={'Rata-rata Efektivitas'} />
                </ComposedChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
