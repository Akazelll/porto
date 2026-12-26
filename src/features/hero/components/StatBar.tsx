export function StatBar({ repoCount }: { repoCount: number | null }) {
  const items = [
    { value: "3+", label: "Years Coding", sub: "since 2023" },
    ...(repoCount !== null
      ? [{ value: `${repoCount}+`, label: "Project", sub: "original repos on GitHub" }]
      : []),
    { value: "Full-Stack", label: "Developer", sub: "role focus" },
  ];

  return (
    <div className="mt-8 border-t border-black/10 lg:mt-10">
        <div className={`grid grid-cols-1 divide-y divide-black/10 sm:divide-y-0 sm:divide-x ${items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {items.map((item) => (
          <div key={item.label} className="px-4 py-5 text-center sm:px-6 sm:py-7">
            <p className="font-display text-2xl font-bold tracking-tight text-panel-foreground sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-panel-accent sm:mt-2 sm:text-xs">
              {item.label}
            </p>
            <p className="mt-1 hidden text-sm text-panel-muted sm:block">{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
