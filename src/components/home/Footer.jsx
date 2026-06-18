export default function Footer() {
    const primaryButton =
        "bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:from-[#6D28D9] hover:to-[#4338CA] active:scale-95 transition-all duration-200";

    return (
        <>
            <style>{`
                @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700&display=swap");

                * {
                    font-family: "Poppins", sans-serif;
                }
            `}</style>

            <footer className="bg-black text-white py-14 px-6">
                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-wrap justify-between gap-12">

                        {/* Brand Section */}
                        <div className="w-full md:w-[40%] lg:w-[30%]">
                            <h2 className="text-xl font-semibold">Resumind</h2>

                            <p className="text-white/60 text-sm mt-4 leading-relaxed">
                                AI-powered resume builder that helps you create, analyze,
                                and optimize your resume to land your dream job faster.
                            </p>

                            <div className="w-40 h-px bg-white/20 mt-6"></div>
                        </div>

                        {/* Links */}
                        <div>
                            <h3 className="text-sm font-medium">Product</h3>
                            <div className="flex flex-col gap-2 mt-5 text-sm text-white/60">
                                {["Home", "Builder", "AI Analysis", "Templates"].map((item) => (
                                    <a key={item} href="#" className="hover:text-white transition">
                                        {item}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Company */}
                        <div>
                            <h3 className="text-sm font-medium">Company</h3>
                            <div className="flex flex-col gap-2 mt-5 text-sm text-white/60">
                                {["About", "Careers", "Blog", "Contact"].map((item) => (
                                    <a key={item} href="#" className="hover:text-white transition">
                                        {item}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Subscribe */}
                        <div className="w-full md:w-[30%] lg:w-[25%]">
                            <h3 className="text-sm font-medium">Get Updates</h3>

                            <p className="text-white/60 text-sm mt-4">
                                Get tips on building a better resume and job insights.
                            </p>

                            <div className="flex items-center border border-white/20 rounded-full overflow-hidden mt-5">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full px-5 py-3 bg-transparent text-sm outline-none text-white placeholder-white/50"
                                />

                                <button className={`px-5 py-2 text-sm rounded-full mr-1 text-black cursor-pointer bg-pink-200`}>
                                    Join
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* Bottom bar */}
                    <div className="w-full h-px bg-white/10 my-10"></div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
                        <p>© 2026 Resumind. All rights reserved.</p>

                        <div className="flex gap-6">
                            <a href="#" className="hover:text-white transition">Terms</a>
                            <a href="#" className="hover:text-white transition">Privacy</a>
                        </div>
                    </div>

                </div>
            </footer>
        </>
    );
}