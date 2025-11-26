import { Link } from "react-router";

export default () => {
    return (
        <div
            className="relative mb-4 rounded-2xl overflow-hidden text-white"
            style={{ backgroundColor: 'oklch(0.488 0.243 264.376)' }}
        >
            {/* Background decoration */}
            <div className="top-0 right-0 absolute w-1/3 h-full">
                <div className="top-10 right-10 absolute bg-yellow-400 rounded-full w-32 h-32"></div>
                <div className="right-32 bottom-20 absolute bg-yellow-300 rounded-full w-24 h-24"></div>
            </div>

            <div className="bottom-0 left-0 absolute w-1/4 h-full">
                <div className="bottom-10 left-10 absolute bg-yellow-500 rounded-full w-20 h-20"></div>
                <div className="top-32 left-20 absolute bg-yellow-400 rounded-full w-16 h-16"></div>
            </div>

            {/* Main content */}
            <div className="relative mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-7xl">
                <div className="lg:text-left text-center">
                    <div className="max-w-3xl">
                        {/* Welcome Title */}
                        <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight">
                            <span className="block">Selamat Datang di <br /> E-Reporting Belanja</span>
                            <span className="block mt-2 text-yellow-400">
                                Kota Surabaya
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-6 max-w-3xl text-blue-100 text-xl">
                            Sistem pelaporan digital terintegrasi untuk memantau dan
                            mengawasi anggaran belanja Kota Surabaya. Transparansi
                            anggaran untuk Surabaya yang lebih baik dan akuntabel.
                        </p>

                        {/* Features */}
                        <div className="gap-4 grid grid-cols-1 sm:grid-cols-3 mt-8">
                            <div className="flex justify-center lg:justify-start items-center">
                                <div className="shrink-0">
                                    <div className="flex justify-center items-center bg-yellow-400 rounded-full w-8 h-8">
                                        <span className="font-bold text-primary">✓</span>
                                    </div>
                                </div>
                                <p className="ml-3 text-blue-100">Transparan</p>
                            </div>
                            <div className="flex justify-center lg:justify-start items-center">
                                <div className="shrink-0">
                                    <div className="flex justify-center items-center bg-yellow-400 rounded-full w-8 h-8">
                                        <span className="font-bold text-primary">✓</span>
                                    </div>
                                </div>
                                <p className="ml-3 text-blue-100">Akuntabel</p>
                            </div>
                            <div className="flex justify-center lg:justify-start items-center">
                                <div className="shrink-0">
                                    <div className="flex justify-center items-center bg-yellow-400 rounded-full w-8 h-8">
                                        <span className="font-bold text-primary">✓</span>
                                    </div>
                                </div>
                                <p className="ml-3 text-blue-100">Terintegrasi</p>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex sm:flex-row flex-col justify-center lg:justify-start gap-4 mt-10">
                            <a
                                href="#trends"
                                className="bg-yellow-400 hover:bg-yellow-300 shadow-2xl px-8 md:px-10 py-3 md:py-4 border border-transparent rounded-md font-medium text-primary text-base md:text-lg text-center transition hover:-translate-y-1 duration-300 ease-in-out transform"
                            >
                                Lihat Tren Laporan
                            </a>
                            <Link
                                to="/reports"
                                className="hover:bg-yellow-400 px-8 md:px-10 py-3 md:py-4 border border-yellow-400 rounded-md font-medium text-yellow-400 hover:text-primary text-base md:text-lg text-center transition hover:-translate-y-1 duration-300 ease-in-out transform"
                            >
                                Semua Laporan
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};