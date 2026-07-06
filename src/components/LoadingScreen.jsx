export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-light/90 text-slate-900 backdrop-blur-2xl dark:bg-bg-dark/90 dark:text-white">
      <div className="rounded-[2rem] border border-white/10 bg-white/80 px-8 py-10 text-center shadow-glow backdrop-blur-2xl dark:bg-slate-950/80">
        <div className="mx-auto h-16 w-16 rounded-full border-4 border-slate-200 border-t-accent animate-spin dark:border-slate-700" />
        <p className="mt-5 font-display text-xl font-semibold">Loading portfolio</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Preparing animated sections and page transitions.</p>
      </div>
    </div>
  );
}