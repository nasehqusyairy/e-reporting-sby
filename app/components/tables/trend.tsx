import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "../ui/table"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs"
import { toRupiah } from "~/lib/to-rupiah"

export default ({ data }: {
    data: ({
        target: number
        realization: number
        percent: number
        year: number
    })[]
}) => {

    // Urutkan dari tahun terbaru → terlama
    const sorted = [...data].sort((a, b) => b.year - a.year);

    // Hitung selisih
    const withDiff = sorted.map((el, idx) => {
        const next = sorted[idx + 1]; // tahun sebelumnya dalam urutan descending

        return {
            ...el,
            diffTarget: next ? el.target - next.target : null,
            diffRealization: next ? el.realization - next.realization : null,
            diffPercent: next ? el.percent - next.percent : null
        };
    });

    return (
        <Tabs defaultValue="diff" className="w-full">

            {/* --- Tab Header --- */}
            <TabsList className="grid grid-cols-2 w-[300px]">
                <TabsTrigger value="diff">Selisih</TabsTrigger>
                <TabsTrigger value="data">Data</TabsTrigger>
            </TabsList>

            {/* --- TAB: DATA --- */}
            <TabsContent value="data">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-right">Tahun</TableHead>
                            <TableHead className="text-right">Target</TableHead>
                            <TableHead className="text-right">Realisasi</TableHead>
                            <TableHead className="text-right">Efektivitas</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {sorted.map((el) => (
                            <TableRow key={el.year}>
                                <TableCell className="text-right">{el.year}</TableCell>
                                <TableCell className="text-right">{toRupiah(el.target)}</TableCell>
                                <TableCell className="text-right">{toRupiah(el.realization)}</TableCell>
                                <TableCell className="text-right">{Math.round(el.percent)}%</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TabsContent>

            {/* --- TAB: SELISIH --- */}
            <TabsContent value="diff">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-right">Tahun</TableHead>
                            <TableHead className="text-right">
                                Target
                            </TableHead>
                            <TableHead className="text-right">
                                Realisasi
                            </TableHead>
                            <TableHead className="text-right">
                                Efektivitas
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {withDiff.map((el) => (
                            <TableRow key={el.year}>
                                <TableCell className="text-right">{el.year}</TableCell>

                                {/* --- Δ Target --- */}
                                <TableCell className="text-right">
                                    {el.diffTarget === null ? (
                                        "-"
                                    ) : (
                                        <span
                                            className={
                                                el.diffTarget > 0
                                                    ? "text-green-600"
                                                    : el.diffTarget < 0
                                                        ? "text-red-600"
                                                        : ""
                                            }
                                        >
                                            {(el.diffTarget >= 0 ? "+" : "") + toRupiah(el.diffTarget)}
                                        </span>
                                    )}
                                </TableCell>

                                {/* --- Δ Realisasi --- */}
                                <TableCell className="text-right">
                                    {el.diffRealization === null ? (
                                        "-"
                                    ) : (
                                        <span
                                            className={
                                                el.diffRealization > 0
                                                    ? "text-green-600"
                                                    : el.diffRealization < 0
                                                        ? "text-red-600"
                                                        : ""
                                            }
                                        >
                                            {(el.diffRealization >= 0 ? "+" : "") +
                                                toRupiah(el.diffRealization)}
                                        </span>
                                    )}
                                </TableCell>

                                {/* --- Δ Efektivitas --- */}
                                <TableCell className="text-right">
                                    {el.diffPercent === null ? (
                                        "-"
                                    ) : (
                                        <span
                                            className={
                                                el.diffPercent > 0
                                                    ? "text-green-600"
                                                    : el.diffPercent < 0
                                                        ? "text-red-600"
                                                        : ""
                                            }
                                        >
                                            {(el.diffPercent >= 0 ? "+" : "") +
                                                Math.round(el.diffPercent) +
                                                "%"}
                                        </span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>

                </Table>
            </TabsContent>

        </Tabs>
    );
}
