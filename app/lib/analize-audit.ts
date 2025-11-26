import type { Expense } from "~/models/expense";

export const analizeAudit = (input: Expense[]) => {
    // --- 1️⃣ Tentukan jumlah level maksimum ---
    const maxLevel = Math.max(...input.map(i => i.kode.split(".").length));

    // --- 2️⃣ Siapkan struktur level ---
    const levels: Expense[][] = Array.from({ length: maxLevel }, () => []);

    // --- 4️⃣ Kelompokkan berdasarkan level ---
    for (const item of input) {
        levels[item.kode.split(".").length - 1].push(item);
    }

    // --- 5️⃣ Hitung total dari bawah ke atas ---
    for (let lvl = maxLevel - 1; lvl > 0; lvl--) {
        const currentLevel = levels[lvl];
        const upperLevel = levels[lvl - 1];

        for (const parent of upperLevel) {
            // ambil semua anak yang kode-nya diawali dengan kode parent + "."
            const children = currentLevel.filter(c => c.kode.split(".").slice(0, -1).join(".") === parent.kode);
            if (children.length) {
                const total_target = children.reduce((sum, c) => sum + (c.total_target ?? c.target ?? 0), 0);
                const total_realisasi = children.reduce((sum, c) => sum + (c.total_realisasi ?? c.realisasi ?? 0), 0);
                parent.total_target = total_target;
                parent.total_realisasi = total_realisasi;
            } else {
                parent.total_target = parent.target ?? 0;
                parent.total_realisasi = parent.realisasi ?? 0;
            }
        }
    }

    // --- 6️⃣ Fungsi untuk menampilkan anak langsung ---

    // --- 7️⃣ Kembalikan objek hasil analisis ---
    return levels;
};

export const getChildren = (levels: Expense[][], kode: string) => {
    const parentLevel = kode.split(".").length;
    const nextLevel = levels[parentLevel];
    if (!nextLevel) return [];
    return nextLevel.filter(item => item.kode.split(".").slice(0, -1).join(".") === kode);
};