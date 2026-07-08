const SacredDivider = () => (
  <div className="flex items-center justify-center gap-4 my-12">
    <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-primary/30" />
    <svg width="32" height="32" viewBox="0 0 100 100" className="text-primary opacity-40">
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="10" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="50" cy="90" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="15.4" cy="30" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="84.6" cy="30" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="15.4" cy="70" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="84.6" cy="70" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
    </svg>
    <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-primary/30" />
  </div>
);

export default SacredDivider;
