export default ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="relative bg-background min-h-screen">
            {/* Background pattern untuk desktop */}
            <div className="block fixed inset-0 pointer-events-none">
                {/* Corner decorations */}
                <div className="top-0 right-0 absolute w-96 h-96">
                    <div
                        className="top-20 right-20 absolute bg-primary rounded-full w-64 h-64"
                    ></div>
                </div>

                <div className="bottom-0 left-0 absolute w-96 h-96">
                    <div
                        className="bottom-20 left-20 absolute bg-primary rounded-full w-56 h-56"
                    ></div>
                </div>
            </div>

            {/* Main content */}
            <div className="z-10 relative">
                {children}
            </div>
        </div>
    );
};