import { cn } from "@/src/lib/utils";

const categories = [
  { label: "Food Security", value: 42, color: "bg-primary" },
  { label: "Housing", value: 28, color: "bg-primary/80" },
  { label: "Healthcare", value: 15, color: "bg-secondary" },
  { label: "Education", value: 10, color: "bg-outline-variant" },
];

export function CategoryChart() {
  return (
    <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm space-y-8 flex flex-col justify-between h-full">
      <div>
        <h3 className="font-headline font-bold text-lg text-on-surface">Categories of Need</h3>
        <p className="text-sm text-on-surface-variant">Distribution by core sector</p>
      </div>

      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat.label} className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-bold text-on-surface uppercase tracking-widest">{cat.label}</span>
              <span className="text-sm font-headline font-bold text-primary">{cat.value}%</span>
            </div>
            <div className="h-2 bg-surface-container rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-1000", cat.color)}
                style={{ width: `${cat.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-3 text-sm font-bold text-primary border border-primary/20 rounded-xl hover:bg-primary/5 transition-colors">
        Detailed Sector Report
      </button>
    </div>
  );
}
