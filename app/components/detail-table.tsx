import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/components/ui/table";
import { useEffect, useState } from "react";
import { toRupiah } from "~/lib/to-rupiah";
import type { IActivity, IExpense, IProgram, ISubCategory } from "~/models/schema";
import { ChevronDown, ChevronRight } from "lucide-react";

export default ({
    treeData
}: { treeData: any }) => {
    // Initialize with all subcategories open by default
    const [openSubcategories, setOpenSubcategories] = useState<Set<string>>(() => {
        return new Set(treeData.map((subcategory: ISubCategory) => subcategory.id));
    });

    useEffect(() => {
        // kososngkan openSubcategories saat komponen dimount
        setOpenSubcategories(new Set());
    }, []);

    const toggleSubcategory = (subcategoryId: string) => {
        const newOpen = new Set(openSubcategories);
        if (newOpen.has(subcategoryId)) {
            newOpen.delete(subcategoryId);
        } else {
            newOpen.add(subcategoryId);
        }
        setOpenSubcategories(newOpen);
    };

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-12"></TableHead>
                    <TableHead>Kode</TableHead>
                    <TableHead className="w-[300px]">Uraian</TableHead>
                    <TableHead className="text-right">Target</TableHead>
                    <TableHead className="text-right">Realisasi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {treeData.map((subcategory: ISubCategory) => {
                    const isOpen = openSubcategories.has(subcategory.id);

                    return (
                        <>
                            {/* Baris Subcategory */}
                            <TableRow key={`sub-${subcategory.id}`} className="font-bold cursor-pointer" onClick={() => toggleSubcategory(subcategory.id)}>
                                <TableCell>
                                    {isOpen ? (
                                        <ChevronDown className="w-4 h-4" />
                                    ) : (
                                        <ChevronRight className="w-4 h-4" />
                                    )}
                                </TableCell>
                                <TableCell>
                                    {subcategory.id}
                                </TableCell>
                                <TableCell className="whitespace-normal">
                                    {subcategory.description}
                                </TableCell>
                                <TableCell className="text-right">
                                    ...
                                </TableCell>
                                <TableCell className="text-right">
                                    ...
                                </TableCell>
                            </TableRow>

                            {/* Content yang bisa di-collapse */}
                            {isOpen && (
                                <>
                                    {/* Program dalam Subcategory */}
                                    {(subcategory as ISubCategory & { programs: IProgram[] }).programs.map((program) => (
                                        <>
                                            {/* Baris Program */}
                                            <TableRow key={`prog-${program.id}`} className="bg-secondary font-bold">
                                                <TableCell></TableCell>
                                                <TableCell>{program.code}</TableCell>
                                                <TableCell colSpan={3} className="whitespace-normal">{program.description}</TableCell>
                                            </TableRow>

                                            {/* Activities dalam Program */}
                                            {(program as IProgram & { activities: IActivity[] }).activities.map((activity) => (
                                                <>
                                                    {/* Baris Activity */}
                                                    <TableRow key={`act-${activity.id}`} className="bg-secondary font-bold">
                                                        <TableCell></TableCell>
                                                        <TableCell>{activity.code}</TableCell>
                                                        <TableCell colSpan={3} className="whitespace-normal">{activity.description}</TableCell>
                                                    </TableRow>

                                                    {/* Expenses dalam Activity */}
                                                    {(activity as IActivity & { expenses: IExpense[] }).expenses.map((expense) => (
                                                        <TableRow key={`exp-${expense.id}`}>
                                                            <TableCell></TableCell>
                                                            <TableCell>{expense.code}</TableCell>
                                                            <TableCell className="whitespace-normal">{expense.description}</TableCell>
                                                            <TableCell className="text-right">{toRupiah(expense.target)}</TableCell>
                                                            <TableCell className="text-right">{toRupiah(expense.realization)}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </>
                                            ))}
                                        </>
                                    ))}
                                </>
                            )}
                        </>
                    );
                })}
            </TableBody>
        </Table>
    );
}