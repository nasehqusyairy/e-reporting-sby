import { Card, CardContent } from "~/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "~/components/ui/table";
import { toRupiah } from "~/lib/to-rupiah";
type Row = {
    code: string,
    description: string,
    from: number
    to: number
    diff: number
}

type Props = {
    fromLabel: string
    toLabel: string
    comparisonResult: { target: Row[]; realization: Row[] }

}

type Mode = 'target' | 'realization'

export default ({ fromLabel, toLabel, comparisonResult }: Props) => {
    const { target, realization } = comparisonResult;

    const renderTable = (rows: Row[], mode: Mode) => (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Kode</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead className="text-right">{fromLabel}</TableHead>
                    <TableHead className="text-right">{toLabel}</TableHead>
                    <TableHead className="text-right">Selisih</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {rows.map((r) => (
                    <TableRow key={r.code} className={r.code.split('.').length === 1 ? "bg-secondary font-bold" : ""}>
                        <TableCell>{r.code}</TableCell>
                        <TableCell>{r.description}</TableCell>
                        <TableCell className="text-right">{mode === 'target' ? toRupiah(r.from) : r.from.toFixed(2) + '%'}</TableCell>
                        <TableCell className="text-right">{mode === 'target' ? toRupiah(r.to) : r.to.toFixed(2) + '%'}</TableCell>
                        <TableCell
                            className={"text-right " +
                                (r.diff > 0
                                    ? "text-green-600"
                                    : r.diff < 0
                                        ? "text-red-600"
                                        : "")
                            }
                        >
                            {mode === 'target' ? toRupiah(r.diff) : r.diff.toFixed(2) + '%'}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );

    return (
        <Card>
            <CardContent>
                <Tabs defaultValue="target">
                    <TabsList>
                        <TabsTrigger value="target">Target</TabsTrigger>
                        <TabsTrigger value="realization">Realisasi</TabsTrigger>
                    </TabsList>

                    <TabsContent value="target">{renderTable(target, 'target')}</TabsContent>
                    <TabsContent value="realization">{renderTable(realization, 'realization')}</TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}