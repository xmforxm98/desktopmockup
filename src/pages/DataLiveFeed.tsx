import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Grid,
    Layout,
    Settings,
    FileText,
    Map,
    Mail,
    CheckCircle2,
    ChevronRight,
    ChevronDown,
    Plane,
    Globe,
    Building2,
    Store,
    Eye,
    MoreVertical,
    Activity,
    ShieldCheck,
    Database,
    BarChart3,
    X
} from 'lucide-react';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    LineChart as ReLineChart,
    Line
} from 'recharts';
import { Card } from "@/components/ui/card";

const sparklineData = [
    { val: 10 }, { val: 12 }, { val: 11 }, { val: 14 }, { val: 13 }, { val: 16 }, { val: 15 }
];

export default function DataLiveFeed() {
    const [activeSourceTab, setActiveSourceTab] = useState('All Source');
    const navigate = useNavigate();

    return (
        <div className="flex h-screen bg-[#0e111d] text-white overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-16 border-r border-white/5 flex flex-col items-center py-6 space-y-8 bg-[#0b0e16]">
                <div
                    onClick={() => navigate('/')}
                    className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-500 shadow-lg shadow-blue-500/10 mb-4 cursor-pointer hover:bg-blue-600/30 transition-all"
                >
                    <Database size={22} />
                </div>
                <NavItem icon={<Grid size={20} />} active />
                <NavItem icon={<Activity size={20} />} />
                <NavItem icon={<Map size={20} />} />
                <NavItem icon={<BarChart3 size={20} />} />
                <NavItem icon={<FileText size={20} />} />
                <NavItem icon={<Mail size={20} />} />
                <NavItem icon={<Settings size={20} />} className="mt-auto" />
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header Tabs */}
                <div className="h-12 border-b border-white/5 flex items-center px-6 bg-[#0b0e16]/50">
                    <div className="flex items-center gap-2 bg-[#1a1e2e] px-4 py-1.5 rounded-t-lg border-t border-x border-blue-500/30 text-[11px] font-bold">
                        <Database size={12} className="text-blue-500" />
                        <span>Data Source Live Feed</span>
                        <X className="w-3 h-3 ml-2 opacity-30" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-10">
                    {/* Section 1: Live Feed Header & Source Cards */}
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold tracking-tight">Live Feed</h1>
                            <div className="relative w-96">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                <input className="w-full bg-[#1a1e2e] border border-white/5 rounded-xl py-2 pl-12 pr-4 text-xs outline-none focus:border-blue-500/30 transition-all" placeholder="Search" />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                    <Grid size={14} className="text-white/20" />
                                    <div className="w-5 h-5 rounded-md bg-blue-600 flex items-center justify-center"><Grid size={12} /></div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em]">Source</h3>
                            <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar no-scrollbar">
                                <SourceCard icon={<Plane size={24} />} title="Aviation" subtitle="Aviation Live Stream : 10m" color="blue" />
                                <SourceCard icon={<Globe size={24} />} title="Border & Customs" subtitle="Aviation Live Stream : 10m" color="cyan" />
                                <SourceCard icon={<Store size={24} />} title="Retail & Hospitality" subtitle="Aviation Live Stream : 10m" color="purple" />
                                <SourceCard icon={<Building2 size={24} />} title="Real Estate" subtitle="Aviation Live Stream : 10m" color="green" />
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Ingestion Metrics */}
                    <section className="space-y-6">
                        <div className="space-y-2">
                            <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em]">Ingestion Metrics: Real-time Data Stream Health</h3>
                            <div className="flex items-center gap-3">
                                {['All Source', 'Aviation', 'Border', 'Real Estate'].map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveSourceTab(tab)}
                                        className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all flex items-center gap-2 border ${activeSourceTab === tab ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                                    >
                                        {tab === 'All Source' ? <Layout size={12} /> : tab === 'Aviation' ? <Plane size={12} /> : <ShieldCheck size={12} />}
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <HealthMetricCard title="Overall Health Score" value="92%" status="Good" color="blue" />
                            <HealthMetricCard title="Total Active Streams" value="25" status="Good" color="cyan" />
                            <HealthMetricCard title="Critical Issues" value="1" status="Critical" color="orange" />
                        </div>
                    </section>

                    {/* Section 3: Data Source Table */}
                    <section className="bg-[#1a1e2e]/30 rounded-2xl border border-white/5 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/5 text-[10px] font-bold text-white/30 uppercase tracking-widest border-b border-white/5">
                                    <th className="px-6 py-4">Data Source <ChevronDown size={10} className="inline ml-1 opacity-20" /></th>
                                    <th className="px-6 py-4">Status <ChevronDown size={10} className="inline ml-1 opacity-20" /></th>
                                    <th className="px-6 py-4">Volume (Rec/min) <ChevronDown size={10} className="inline ml-1 opacity-20" /></th>
                                    <th className="px-6 py-4">Latency <ChevronDown size={10} className="inline ml-1 opacity-20" /></th>
                                    <th className="px-6 py-4">Error Rate <ChevronDown size={10} className="inline ml-1 opacity-20" /></th>
                                    <th className="px-6 py-4">Last Suc. Sync <ChevronDown size={10} className="inline ml-1 opacity-20" /></th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="text-[12px] divide-y divide-white/5">
                                <TableRow source="Border & Customs" status="Optimal" statusColor="cyan" volume="350,210" latency="0.5s" error="0.001%" sync="0.2s ago" />
                                <TableRow source="  Sub-stream: Import" status="Optimal" statusColor="cyan" volume="200,100" latency="0.3s" error="0.000%" sync="0.1s ago" isChild />
                                <TableRow source="  Sub-stream: Export" status="Optimal" statusColor="cyan" volume="150,110" latency="0.7s" error="0.001%" sync="0.4s ago" isChild />
                                <TableRow source="Aviation" status="Optimal" statusColor="cyan" volume="120,550" latency="1.2s" error="0.005%" sync="1.0s ago" icon={<Plane size={14} className="text-blue-500 mr-2" />} />
                                <TableRow source="  Sub-stream: Flights" status="Optimal" statusColor="cyan" volume="90,000" latency="1.0s" error="0.003%" sync="0.8s ago" isChild />
                                <TableRow source="Retail & Hospitality" status="Fixing" statusColor="orange" volume="280,120" latency="5.0s" error="0.12%" sync="5.5s ago" label="(Schema Mismatch)" showActionBtn />
                                <TableRow source="Real Estate" status="Optimal" statusColor="cyan" volume="80,050" latency="0.8s" error="0.002%" sync="0.6s ago" />
                            </tbody>
                        </table>
                    </section>
                </div>
            </main>

            {/* Right Sidebar */}
            <aside className="w-80 border-l border-white/5 bg-[#0b0e16]/80 flex flex-col p-6 overflow-y-auto no-scrollbar pt-12">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                    <Layout size={18} className="text-white/40" />
                    <Search size={18} className="text-white/40" />
                </div>

                <div className="space-y-6 flex-1">
                    <CumulativeMetric title="Total Data Volume" value="1.5 PB" unit="Petabytes" />
                    <CumulativeMetric title="Last Audit" value="2025-10-01" unit="Completed" />
                    <CumulativeMetric title="Data Reliability" value="99.99%" unit="(Quality Agent Verification)" />
                    <CumulativeMetric title="Data Governance Compliance" value="100%" unit="Policy Adherence" />
                    <CumulativeMetric title="Average Query Latency" value="25 ms" unit="Performance metric" />
                    <CumulativeMetric title="Daily Ingestion Growth" value="+2.1 TB/Day" unit="Rate of growth" />
                </div>

                <div className="space-y-3 pt-10">
                    <button className="w-full py-3 rounded-xl bg-blue-600/30 text-blue-400 font-bold text-xs border border-blue-500/20 hover:bg-blue-600/40 transition-all">Explore Unified Data</button>
                    <button className="w-full py-3 rounded-xl bg-blue-600/80 text-white font-bold text-xs shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">Audit Report</button>
                    <button className="w-full py-3 rounded-xl bg-blue-600/30 text-blue-400 font-bold text-xs border border-blue-500/20 hover:bg-blue-600/40 transition-all">View Data Lineage</button>
                </div>
            </aside>
        </div>
    );
}

function NavItem({ icon, active = false, className = "" }: { icon: React.ReactNode, active?: boolean, className?: string }) {
    return (
        <div className={`p-2.5 rounded-lg cursor-pointer transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-white/20 hover:text-white/40'} ${className}`}>
            {icon}
        </div>
    );
}

function SourceCard({ icon, title, subtitle, color }: { icon: React.ReactNode, title: string, subtitle: string, color: string }) {
    const colors: Record<string, string> = {
        blue: 'from-blue-500/20 to-transparent border-blue-500/30',
        cyan: 'from-cyan-500/20 to-transparent border-cyan-500/30',
        purple: 'from-purple-500/20 to-transparent border-purple-500/30',
        green: 'from-green-500/20 to-transparent border-green-500/30',
    };
    const iconColors: Record<string, string> = {
        blue: 'bg-blue-500/20 text-blue-400',
        cyan: 'bg-cyan-500/20 text-cyan-400',
        purple: 'bg-purple-500/20 text-purple-400',
        green: 'bg-green-500/20 text-green-400',
    };

    return (
        <div className={`min-w-[280px] p-6 rounded-3xl bg-gradient-to-br border shadow-xl ${colors[color]}`}>
            <div className="flex items-center gap-4 mb-8">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconColors[color]}`}>
                    {icon}
                </div>
                <div>
                    <h4 className="text-base font-bold text-white/90">{title}</h4>
                    <p className="text-[10px] font-bold text-white/20">{subtitle}</p>
                </div>
            </div>
            <div className="flex justify-end">
                <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold hover:bg-white/10 transition-all">
                    Explore More <ChevronRight size={12} />
                </button>
            </div>
        </div>
    );
}

function HealthMetricCard({ title, value, status, color }: { title: string, value: string, status: string, color: string }) {
    const statusColors: Record<string, string> = {
        blue: 'text-blue-500',
        cyan: 'text-cyan-500',
        orange: 'text-orange-500',
    };

    return (
        <Card className="bg-[#1a1e2e]/50 border-none p-6 rounded-2xl flex flex-col justify-between min-h-[140px] shadow-none">
            <div className="flex items-center justify-between">
                <h4 className="text-[11px] font-bold text-white/40 uppercase tracking-widest">{title}</h4>
                <div className="flex items-center gap-1.5 p-1 rounded-full bg-blue-500/5 px-2">
                    <div className={`w-1 h-1 rounded-full animate-pulse ${status === 'Critical' ? 'bg-orange-500' : 'bg-blue-500'}`} />
                    <span className="text-[8px] font-black text-white/20 uppercase">Live Data</span>
                </div>
            </div>
            <div className="flex items-end justify-between">
                <div>
                    <p className="text-3xl font-black tracking-tighter mb-1">{value}</p>
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${statusColors[color]}`}>{status}</p>
                </div>
                <div className="w-24 h-10">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={sparklineData}>
                            <Area
                                type="monotone"
                                dataKey="val"
                                stroke={color === 'orange' ? '#f97316' : color === 'cyan' ? '#06b6d4' : '#3b82f6'}
                                strokeWidth={2}
                                fill="none"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Card>
    );
}

function TableRow({ source, status, statusColor, volume, latency, error, sync, label, isChild = false, icon, showActionBtn = false }: any) {
    return (
        <tr className={`group hover:bg-white/[0.02] transition-colors ${isChild ? 'text-white/40' : 'font-bold'}`}>
            <td className="px-6 py-4 flex items-center">
                {source.startsWith('  ') && <span className="w-4 h-4 border-l-2 border-b-2 border-white/10 ml-2 mr-3 mt-[-8px] rounded-bl-lg" />}
                {icon}
                {!icon && !isChild && <div className="w-2.5 h-2.5 rounded-full bg-blue-500/20 mr-3 border border-blue-500/30 flex items-center justify-center"><div className="w-1 h-1 rounded-full bg-blue-500" /></div>}
                <span className={isChild ? "ml-1" : ""}>{source.trim()}</span>
            </td>
            <td className={`px-6 py-4`}>
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusColor === 'cyan' ? 'bg-cyan-500' : 'bg-orange-500'}`} />
                    <span className={statusColor === 'cyan' ? 'text-cyan-500' : 'text-orange-500'}>{status}</span>
                </div>
            </td>
            <td className="px-6 py-4 opacity-80">{volume}</td>
            <td className={`px-6 py-4 font-mono ${latency.startsWith('5') ? 'text-orange-500' : 'opacity-80'}`}>{latency}</td>
            <td className="px-6 py-4 opacity-80">{error} <span className="text-[10px] text-white/10 ml-1">{label}</span></td>
            <td className="px-6 py-4 opacity-50">{sync}</td>
            <td className="px-6 py-4">
                <div className="flex items-center gap-6">
                    {showActionBtn ? (
                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[9px] font-bold text-white/60">
                            <div className="w-1.5 h-1.5 rounded-sm bg-white" /> Stop Auto Fixing
                        </button>
                    ) : (
                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[9px] font-bold text-white/60 hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100">
                            <Eye size={12} /> View Details
                        </button>
                    )}
                    <MoreVertical size={14} className="text-white/10 cursor-pointer" />
                </div>
            </td>
        </tr>
    );
}

function CumulativeMetric({ title, value, unit }: { title: string, value: string, unit: string }) {
    return (
        <div className="space-y-2 group cursor-pointer">
            <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-bold text-white/30 uppercase tracking-widest flex items-center gap-1.5">
                    <CheckCircle2 size={10} className="text-blue-500/40" /> {title}
                </h4>
                <span className="text-[8px] font-black text-white/10 uppercase tracking-widest">Live Stream</span>
            </div>
            <div className="flex items-end justify-between">
                <div>
                    <p className="text-lg font-black tracking-tight group-hover:text-blue-400 transition-colors">{value}</p>
                    <p className="text-[9px] font-bold text-white/10 uppercase tracking-wide">{unit}</p>
                </div>
                <div className="w-32 h-6 opacity-30 group-hover:opacity-100 transition-all">
                    <ResponsiveContainer width="100%" height="100%">
                        <ReLineChart data={sparklineData}>
                            <Line type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={2} dot={false} />
                        </ReLineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
