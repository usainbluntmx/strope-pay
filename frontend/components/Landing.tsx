export default function Landing() {
    return (
        <div className="relative flex flex-col min-h-screen overflow-x-hidden">

            {/* Background */}
            <div className="fixed inset-0 grid-bg pointer-events-none opacity-40"></div>
            <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blob rounded-full pointer-events-none"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blob rounded-full pointer-events-none"></div>

            {/* NAV */}
            <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto w-full backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-50 rounded-b-xl">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-primary rounded-lg text-white shadow-[0_0_15px_rgba(192,37,244,0.4)]">
                        💳
                    </div>
                    <span className="text-xl font-bold tracking-tight uppercase">
                        Monad Pay
                    </span>
                </div>

                <button className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 px-6 py-2 rounded-full font-bold text-sm transition-all">
                    Connect
                </button>
            </nav>

            {/* HERO */}
            <main className="flex-grow flex flex-col items-center justify-center px-6 py-20 max-w-7xl mx-auto w-full relative text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                    Next-Gen On-Chain Subscriptions
                </div>

                <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter mt-8">
                    Stop Paying <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                        Like it's 2010
                    </span>
                </h1>

                <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed mt-6">
                    The first truly on-chain subscription engine for Monad.
                    Fast, fun, and stable.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center pt-10">
                    <button className="px-10 py-5 bg-primary text-white rounded-full font-bold text-lg hover:scale-105 transition-transform neon-glow">
                        Launch App 🚀
                    </button>

                    <button className="px-10 py-5 border-2 border-primary/30 text-slate-100 rounded-full font-bold text-lg hover:bg-primary/5 transition-colors">
                        Read Docs
                    </button>
                </div>
            </main>

            {/* FEATURES */}
            <section className="max-w-7xl mx-auto w-full px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <Feature
                        title="Ultra Fast"
                        desc="Sub-second finality for every subscription trigger."
                    />

                    <Feature
                        title="Low Cost"
                        desc="Gas-optimized smart contracts."
                    />

                    <Feature
                        title="Fully Automated"
                        desc="Permissionless execution model."
                    />

                </div>
            </section>

            <footer className="py-12 border-t border-white/5 px-6 text-center text-slate-500 text-sm">
                © 2026 Monad Pay Labs
            </footer>
        </div>
    );
}

function Feature({ title, desc }: { title: string; desc: string }) {
    return (
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors">
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-slate-400 text-sm">{desc}</p>
        </div>
    );
}