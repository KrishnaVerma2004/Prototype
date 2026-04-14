import { FileText, Handshake, Users } from "lucide-react";
import { cn } from "@/src/lib/utils";

const reports = [
  {
    id: 1,
    title: "Emergency Food Supply - Zone 4",
    time: "2m ago",
    description: "Reported by Local Lead. Affecting 25 families due to supply chain delay.",
    priority: true,
    icon: FileText,
    color: "bg-primary-container/20 text-primary",
  },
  {
    id: 2,
    title: "Shelter Structural Check",
    time: "15m ago",
    description: "Routine report from Westside Community Center.",
    priority: false,
    icon: FileText,
    color: "bg-surface-container-high text-on-surface-variant",
  },
];

const matches = [
  {
    id: 1,
    title: "Dr. Sarah Jenkins Matched",
    time: "Just now",
    description: "Matched with 'Weekend Medical Clinic' for Health Sector support.",
    avatars: ["https://picsum.photos/seed/doc1/40/40", "https://picsum.photos/seed/clinic/40/40"],
    icon: Handshake,
    color: "bg-secondary-container/20 text-secondary",
  },
  {
    id: 2,
    title: "12 Logistics Volunteers Deployed",
    time: "45m ago",
    description: "Assigned to Food Distribution Task #288.",
    icon: Users,
    color: "bg-secondary-container/20 text-secondary",
  },
];

export function ActivityLog() {
  return (
    <section className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="font-headline font-bold text-2xl text-on-surface tracking-tight">Recent Activity</h3>
          <p className="text-sm text-on-surface-variant">Real-time ingestion and operations</p>
        </div>
        <button className="text-primary font-bold text-[10px] tracking-[0.2em] uppercase hover:underline underline-offset-8 transition-all">
          View All Logs
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* New Reports */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6 border-b border-outline-variant/15 pb-2">
            New Reports
          </h4>
          <div className="space-y-2">
            {reports.map((report) => (
              <div key={report.id} className="group flex gap-6 p-4 rounded-2xl hover:bg-surface-container-low transition-all duration-300 cursor-pointer">
                <div className={cn("w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center", report.color)}>
                  <report.icon className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-on-surface group-hover:text-primary transition-colors">{report.title}</h5>
                    <span className="text-[10px] text-on-surface-variant font-medium">{report.time}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant line-clamp-2 leading-relaxed">{report.description}</p>
                  {report.priority && (
                    <span className="inline-block bg-tertiary-container text-tertiary text-[10px] font-bold px-2 py-0.5 rounded-full mt-2 tracking-wider">
                      PRIORITY
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Matches */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6 border-b border-outline-variant/15 pb-2">
            Operational Matches
          </h4>
          <div className="space-y-2">
            {matches.map((match) => (
              <div key={match.id} className="group flex gap-6 p-4 rounded-2xl hover:bg-secondary-container/5 transition-all duration-300 cursor-pointer">
                <div className={cn("w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center", match.color)}>
                  <match.icon className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-on-surface group-hover:text-secondary transition-colors">{match.title}</h5>
                    <span className="text-[10px] text-on-surface-variant font-medium">{match.time}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{match.description}</p>
                  {match.avatars && (
                    <div className="flex -space-x-2 mt-3">
                      {match.avatars.map((avatar, i) => (
                        <div key={i} className="w-7 h-7 rounded-full border-2 border-white overflow-hidden shadow-sm">
                          <img src={avatar} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
