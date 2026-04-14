/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { StatCard } from "./components/StatCard";
import { Heatmap } from "./components/Heatmap";
import { CategoryChart } from "./components/CategoryChart";
import { ActivityLog } from "./components/ActivityLog";
import { FileText, Users, AlertCircle, Plus, Home, Database, Map as MapIcon, Settings } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      
      <main className="md:ml-72 min-h-screen pb-24 md:pb-8">
        <Header />
        
        <div className="p-8 space-y-12 max-w-7xl mx-auto">
          {/* Stats Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <StatCard 
              label="Total Needs Reported"
              value="1,284"
              trend="+12%"
              trendLabel="vs last month"
              icon={FileText}
            />
            <StatCard 
              label="Active Volunteers"
              value="452"
              badge="On Mission"
              icon={Users}
            />
            <StatCard 
              label="Urgent Interventions"
              value="18"
              trend="Critical"
              trendLabel="Requires Immediate Action"
              icon={AlertCircle}
              variant="urgent"
            />
          </motion.section>

          {/* Visualization Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-8">
              <Heatmap />
            </div>
            <div className="lg:col-span-4">
              <CategoryChart />
            </div>
          </motion.section>

          {/* Activity Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <ActivityLog />
          </motion.section>
        </div>
      </main>

      {/* Mobile Floating Action Button */}
      <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 bg-primary-gradient text-white rounded-full shadow-2xl flex items-center justify-center z-50 active:scale-90 transition-transform">
        <Plus className="w-6 h-6" />
      </button>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-outline-variant/10 flex justify-around items-center py-4 px-6 z-40">
        <a href="#" className="flex flex-col items-center gap-1 text-primary">
          <Home className="w-5 h-5 fill-current" />
          <span className="text-[10px] font-bold">Home</span>
        </a>
        <a href="#" className="flex flex-col items-center gap-1 text-on-surface-variant">
          <Database className="w-5 h-5" />
          <span className="text-[10px] font-bold">Data</span>
        </a>
        <a href="#" className="flex flex-col items-center gap-1 text-on-surface-variant">
          <Users className="w-5 h-5" />
          <span className="text-[10px] font-bold">People</span>
        </a>
        <a href="#" className="flex flex-col items-center gap-1 text-on-surface-variant">
          <Settings className="w-5 h-5" />
          <span className="text-[10px] font-bold">Config</span>
        </a>
      </nav>
    </div>
  );
}
