export type NavigationItem = {
    label: string;
    href?: string;
    isButton?: boolean;
    children?: NavigationItem[];
}

export const navigation: NavigationItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Laporan", href: "/reports" },
    { label: "Perbandingan", href: "/compare" },

    { label: "Admin", href: "http://localhost:5000", isButton: true },
    { label: "separator", },
    { label: "theme", },
]