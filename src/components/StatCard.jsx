import { cn } from "@/src/lib/utils";

export function StatCard({ label, value, trend, trendLabel, badge, icon: Icon, variant = "default" }) {
  return (
    <div className={cn(
      "p-8 rounded-[2.5rem] relative overflow-hidden group transition-all duration-500 hover:scale-[1.02]",
      variant === "urgent" 
        ? "bg-tertiary-container/20 border-2 border-tertiary-container/30" 
        : "bg-surface-container-lowest shadow-[0_40px_60px_-15px_rgba(22,28,34,0.04)]"
    )}>
      <div className="relative z-10">
        <p className={cn(
          "text-[10px] font-bold tracking-[0.15em] uppercase mb-2",
          variant === "urgent" ? "text-tertiary" : "text-on-surface-variant"
        )}>
          {label}
        </p>
        <h3 className={cn(
          "font-headline font-extrabold text-5xl tracking-tighter",
          variant === "urgent" ? "text-tertiary" : "text-primary"
        )}>
          {value}
        </h3>
        
        <div className="mt-4 flex items-center gap-2">
          {trend && (
            <span className={cn(
              "font-bold text-sm",
              variant === "urgent" ? "text-red-600" : "text-secondary"
            )}>
              {trend}
            </span>
          )}
          {trendLabel && (
            <span className="text-on-surface-variant text-xs font-medium">
              {trendLabel}
            </span>
          )}
          {badge && (
            <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              {badge}
            </span>
          )}
        </div>
      </div>
      
      <Icon className={cn(
        "absolute -right-4 -bottom-4 w-32 h-32 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6",
        variant === "urgent" ? "text-tertiary/5" : "text-primary/5"
      )} />
    </div>
  );
}
