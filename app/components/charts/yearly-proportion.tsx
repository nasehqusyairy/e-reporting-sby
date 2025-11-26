import { useCallback, useEffect, useMemo, useState } from "react"
import { Link } from "react-router"
import { Label, Pie, PieChart, Sector } from "recharts"
import type { PieSectorDataItem } from "recharts/types/polar/Pie"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "~/components/ui/card"
import {
    ChartContainer,
    ChartStyle,
    ChartTooltip,
    ChartTooltipContent,
} from "~/components/ui/chart"
import { toRupiah } from "~/lib/to-rupiah"

export default function YearlyProportion({
    proportion,
    title,
    href
}: {
    proportion: Record<string, number>,
    title: string,
    href: string
}) {
    const id = "pie-proportion"

    // Ambil key yang diawali huruf besar (A-Z) dan bukan 'years'
    const keys = Object.keys(proportion).filter((k) => /^[A-Z]/.test(k) && k !== 'years' && k !== 'Selisih' && k !== 'Target')

    // Bentuk data untuk PieChart
    const chartData = keys.map((k, index) => ({
        label: k,
        value: proportion[k],
        fill: `var(--chart-${index + 1})`,
    }))

    // Cari index dengan nilai tertinggi
    const findHighestValueIndex = useCallback(() => {
        if (chartData.length === 0) return 0

        let highestIndex = 0
        let highestValue = chartData[0].value

        chartData.forEach((item, index) => {
            if (item.value > highestValue) {
                highestValue = item.value
                highestIndex = index
            }
        })

        return highestIndex
    }, [chartData])

    const realizationValue = proportion.total || 0

    // Set activeIndex ke index dengan nilai tertinggi
    const [activeLabel, setActiveLabel] = useState(chartData[findHighestValueIndex()]?.label)

    const activeIndex = useMemo(() => {
        return chartData.findIndex((item) => item.label === activeLabel)
    }, [activeLabel, chartData])

    // Update activeLabel ketika data berubah
    useEffect(() => {
        const highestIndex = findHighestValueIndex()
        setActiveLabel(chartData[highestIndex]?.label)
    }, [chartData, findHighestValueIndex])

    return (
        <Card data-chart={id}>
            <ChartStyle id={id} config={{}} />
            <CardHeader className="flex-row items-start space-y-0 pb-0">
                <div className="gap-1 grid">
                    <CardTitle>
                        <Link className="text-primary underline" to={href}>{title}</Link>
                    </CardTitle>
                    <CardDescription>Target: {toRupiah(proportion.target)}</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    id={id}
                    config={{}}
                    className="mx-auto mb-4 w-full aspect-square"
                >
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Pie
                            data={chartData}
                            dataKey="value"
                            nameKey="label"
                            innerRadius={60}
                            strokeWidth={5}
                            activeIndex={activeIndex}
                            activeShape={({ outerRadius = 0, ...props }: PieSectorDataItem) => (
                                <g>
                                    <Sector {...props} outerRadius={outerRadius + 10} />
                                    <Sector {...props} outerRadius={outerRadius + 25} innerRadius={outerRadius + 12} />
                                </g>
                            )}
                        >
                            <Label
                                content={({ viewBox }) => {
                                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                        return (
                                            <text
                                                x={viewBox.cx}
                                                y={viewBox.cy}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                            >
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={viewBox.cy}
                                                    className="fill-foreground font-bold text-3xl"
                                                >
                                                    {`${toRupiah(realizationValue / 1000000)}M`}
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) + 24}
                                                    className="fill-muted-foreground"
                                                >
                                                    Total Realisasi
                                                </tspan>
                                            </text>
                                        )
                                    }
                                    return null
                                }}
                            />
                        </Pie>
                    </PieChart>
                </ChartContainer>
                {keys.map((el, i) => (
                    <div key={i} className="flex justify-between mb-2 text-xs">
                        <div className="flex items-center gap-2">
                            <div className='rounded size-4' style={{ background: `var(--chart-${i + 1})` }} />
                            <span>{el}</span>
                        </div>
                        <div>{`${toRupiah(proportion[el])}`}</div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}