import { Search, Bell } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-30 glass-panel px-8 py-4 flex justify-between items-center border-b border-outline-variant/10">
      <div>
        <h2 className="font-headline font-bold text-xl text-primary tracking-tight">Community Insights</h2>
        <p className="text-[10px] text-on-surface-variant font-bold tracking-widest uppercase">REAL-TIME DATA OVERVIEW</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
          <input
            type="text"
            placeholder="Search reports..."
            className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container transition-colors rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-white shadow-sm cursor-pointer">
            <img
              src="https://picsum.photos/seed/leader/100/100"
              alt="User profile"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
