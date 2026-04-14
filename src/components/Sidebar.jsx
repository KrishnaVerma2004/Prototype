import { LayoutDashboard, Database, Users, Map, HelpCircle, LogOut } from "lucide-react";
import { cn } from "@/src/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Database, label: "Data Ingestion" },
  { icon: Users, label: "Volunteer Hub" },
  { icon: Map, label: "Needs Directory" },
];

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col h-screen w-72 fixed left-0 top-0 z-40 bg-surface border-r border-outline-variant/15 p-6 space-y-2">
      <div className="mb-10 px-2">
        <h1 className="font-headline font-extrabold text-primary text-2xl tracking-tighter">Impact HQ</h1>
        <p className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase opacity-70">Community Portal</p>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
              item.active
                ? "bg-surface-container text-primary font-bold"
                : "text-on-surface-variant hover:bg-surface-container/50 hover:translate-x-1"
            )}
          >
            <item.icon className={cn("w-5 h-5", item.active && "fill-current")} />
            <span className="text-sm tracking-wide">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="pt-6">
        <button className="w-full bg-primary-gradient text-white py-3 px-4 rounded-xl font-sans text-sm font-semibold shadow-lg hover:shadow-primary/20 active:scale-95 transition-all">
          New Impact Report
        </button>
      </div>

      <div className="mt-auto space-y-1 pt-6 border-t border-outline-variant/10">
        <a href="#" className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container/50 transition-all rounded-lg">
          <HelpCircle className="w-5 h-5" />
          <span className="text-sm">Help Center</span>
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container/50 transition-all rounded-lg">
          <LogOut className="w-5 h-5 text-red-500" />
          <span className="text-sm">Log Out</span>
        </a>
      </div>
    </aside>
  );
}
