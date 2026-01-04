import React, { useState } from 'react';
import {
    Calendar,
    TrainFront as Train,
    Info,
    ChevronDown,
    TrendingDown,
    Activity,
    Users,
    Clock,
    MapPin,
    Layout
} from 'lucide-react';
import { Card } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { ChartConfig } from "@/components/ui/chart";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import {
    ResponsiveContainer,
    XAxis,
    YAxis,
    CartesianGrid,
    Area,
    AreaChart,
} from 'recharts';
import {
    stations,
    passengerTrend,
    travelTimes,
    dailyMetroData
} from '../lib/mockData';
import { MapContainer, TileLayer, Polyline } from 'react-leaflet';
import { motion } from 'framer-motion';

// Explicitly define colors for better visibility in charts
const COLORS = {
    pink: "#ff5794",
    cyan: "#00f5fb",
    blue: "#3b82f6",
};

const chartConfig = {
    line1: { label: "Red Line", color: COLORS.pink },
    line2: { label: "Green Line", color: COLORS.cyan },
} satisfies ChartConfig;

import { useNavigate } from 'react-router-dom';

export default function MetroDashboard() {
    const navigate = useNavigate();
    const [activeBottomTab, setActiveBottomTab] = useState('Month');
    const [activePassengerTab, setActivePassengerTab] = useState('Total');

    return (
        <div className="min-h-screen p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto overflow-x-hidden pt-0">
            {/* 0. Page Title with Equal Spacing */}
            <div className="py-10 flex flex-col items-center gap-4">
                <h1 className="text-xl font-bold text-center tracking-tight">Dubai Metro Dashboard</h1>
                <div className="flex gap-3">
                    <button
                        onClick={() => navigate('/live-feed')}
                        className="px-4 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-[11px] font-bold text-blue-400 hover:bg-blue-600/30 transition-all flex items-center gap-2"
                    >
                        <Activity size={12} /> Switch to Data Live Feed
                    </button>
                    <button
                        onClick={() => navigate('/builder')}
                        className="px-4 py-1.5 rounded-full bg-purple-600/20 border border-purple-500/30 text-[11px] font-bold text-purple-400 hover:bg-purple-600/30 transition-all flex items-center gap-2"
                    >
                        <Layout size={12} /> Open Canvas Builder
                    </button>
                </div>
            </div>

            {/* 1. Filter Row */}
            <section className="flex flex-wrap items-end gap-6 pb-2">
                <FilterGroup label="Data Range" icon={<Calendar size={12} />}>
                    <div className="relative">
                        <input type="date" defaultValue="2025-05-20" className="filter-input w-44 pr-10" />
                        <Calendar size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" />
                    </div>
                </FilterGroup>

                <FilterGroup label="Metro Line" icon={<Train size={12} />}>
                    <Select defaultValue="all">
                        <SelectTrigger className="filter-input w-44 shadow-none">
                            <SelectValue placeholder="All Lines" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1a1e2e] border-white/10 text-white">
                            <SelectItem value="all">All Lines</SelectItem>
                            <SelectItem value="red">Red Line</SelectItem>
                            <SelectItem value="green">Green Line</SelectItem>
                        </SelectContent>
                    </Select>
                </FilterGroup>

                <FilterGroup label="Station" icon={<MapPin size={12} />}>
                    <Select defaultValue="all">
                        <SelectTrigger className="filter-input w-44 shadow-none">
                            <SelectValue placeholder="All Stations" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1a1e2e] border-white/10 text-white">
                            <SelectItem value="all">All Stations</SelectItem>
                            <SelectItem value="dubai-mall">Dubai Mall</SelectItem>
                            <SelectItem value="union">Union</SelectItem>
                        </SelectContent>
                    </Select>
                </FilterGroup>

                <FilterGroup label="Time Period" icon={<Clock size={12} />}>
                    <Select defaultValue="all">
                        <SelectTrigger className="filter-input w-44 shadow-none">
                            <SelectValue placeholder="All Times" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1a1e2e] border-white/10 text-white">
                            <SelectItem value="all">All Times</SelectItem>
                            <SelectItem value="standard">Standard Limit 24h</SelectItem>
                        </SelectContent>
                    </Select>
                </FilterGroup>

                <div className="flex items-center gap-2 ml-auto">
                    <button className="btn-secondary">Reset</button>
                    <button className="btn-primary">Apply</button>
                    <button className="btn-secondary px-4">Save</button>
                </div>
            </section>

            {/* 2. Map Row */}
            <section className="glass-card overflow-hidden h-72 relative">
                <div className="absolute top-4 left-6 z-[1000] space-y-1">
                    <h2 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">UAE METRO MAP</h2>
                </div>
                <MapContainer center={[25.1972, 55.2744]} zoom={12} zoomControl={false} className="h-full w-full">
                    <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                    <Polyline
                        positions={[[25.1, 55.1], [25.2, 55.27], [25.25, 55.327]]}
                        color={COLORS.pink}
                        weight={3}
                        opacity={0.5}
                    />
                </MapContainer>
            </section>

            {/* 3. Middle Section: 4 Columns Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[320px]">
                {/* Col 1: Station Status */}
                <Card className="glass-card p-5 flex flex-col h-full border-none shadow-none">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-bold text-white/80">Station Status</h3>
                        <button className="text-white/20 hover:text-white transition-colors"><ChevronDown size={14} /></button>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                        {stations.map(s => (
                            <div key={s.name} className="flex items-center justify-between group">
                                <div className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                                    <span className="text-[11px] text-white/60 group-hover:text-white transition-colors">{s.name}</span>
                                </div>
                                <span className="status-badge" style={{ color: s.color, backgroundColor: `${s.color}15` }}>{s.status}</span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full text-center text-[10px] text-white/20 hover:text-white/40 font-bold uppercase tracking-widest pt-4">
                        +30 more
                    </button>
                </Card>

                {/* Col 2: Current Passenger Count */}
                <Card className="glass-card p-5 flex flex-col h-full border-none shadow-none">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs font-bold text-white/80">Current Passenger Count</h3>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20">
                            <span className="w-1 h-1 rounded-full bg-neon-pink animate-pulse" />
                            <span className="text-[8px] font-bold text-neon-pink uppercase">Live-Stream</span>
                        </div>
                    </div>

                    <div className="flex gap-4 border-b border-white/5 mb-4">
                        {['Total', 'Red Line', 'Green Line'].map(tab => (
                            <button
                                key={tab}
                                className={`text-[10px] pb-2 font-bold transition-all relative ${activePassengerTab === tab ? 'text-white' : 'text-white/30'}`}
                                onClick={() => setActivePassengerTab(tab)}
                            >
                                {tab}
                                {activePassengerTab === tab && <motion.div layoutId="ptab" className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#3b82f6]" />}
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 flex flex-col justify-end">
                        <div className="mb-4">
                            <p className="text-2xl font-bold flex items-center gap-2">
                                145,723
                                <span className="text-[10px] text-neon-pink flex items-center gap-0.5">
                                    <TrendingDown size={12} className="rotate-180 text-[#ff5794]" /> 22%
                                </span>
                            </p>
                            <p className="text-[9px] text-white/30 font-bold tracking-tight">Yesterday 132,400</p>
                        </div>
                        <div className="h-24 w-full opacity-100">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={passengerTrend}>
                                    <defs>
                                        <linearGradient id="colorPassenger" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Area
                                        type="monotone"
                                        dataKey="count"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        fill="url(#colorPassenger)"
                                        fillOpacity={1}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Card>

                {/* Col 3: Train Status */}
                <Card className="glass-card p-5 flex flex-col h-full border-none shadow-none">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xs font-bold text-white/80">Train Status</h3>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20">
                            <span className="w-1 h-1 rounded-full bg-neon-pink animate-pulse" />
                            <span className="text-[8px] font-bold text-neon-pink uppercase">Live-Stream</span>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/5 rounded-lg"><Activity size={16} className="text-white/40" /></div>
                            <div>
                                <p className="text-xl font-bold tracking-tight">145,723</p>
                                <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest">Yesterday <span className="text-[#00f5fb]">+ 22%</span></p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 border border-white/5">
                            <p className="text-[14px] font-bold">::23 <span className="text-white/20 ml-2 font-normal">Arriving Soon</span></p>
                            <span className="text-[9px] font-black text-[#00f5fb] ml-auto">ON TIME</span>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 border border-white/5">
                            <p className="text-[14px] font-bold">4,500 <span className="text-white/20 ml-2 font-normal">Current Load</span></p>
                            <span className="text-[9px] font-black text-[#ff5794] ml-auto">HEAVY</span>
                        </div>
                    </div>
                </Card>

                {/* Col 4: Average Travel Time */}
                <Card className="glass-card p-5 flex flex-col h-full border-none shadow-none">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xs font-bold text-white/80">Average Travel Time</h3>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20">
                            <span className="w-1 h-1 rounded-full bg-neon-pink animate-pulse" />
                            <span className="text-[8px] font-bold text-neon-pink uppercase">Live-Stream</span>
                        </div>
                    </div>
                    <div className="space-y-6">
                        {travelTimes.map(t => (
                            <div key={t.route} className="group">
                                <div className="flex items-center lg:flex-col lg:items-start xl:flex-row xl:items-center justify-between mb-1">
                                    <p className="text-[11px] font-bold text-white/80 tracking-tight flex items-center gap-2">
                                        <Clock size={10} className="text-white/20" /> {t.route}
                                    </p>
                                    <span className="text-xs font-mono font-bold text-[#00f5fb]">{t.time}</span>
                                </div>
                                <p className="text-[9px] text-white/30 font-bold ml-5 uppercase tracking-wider">Trend: <span className="text-[#00f5fb]">{t.trend}</span></p>
                            </div>
                        ))}
                    </div>
                </Card>
            </section>

            {/* 4. Bottom Section: Daily Metro Chart */}
            <section className="glass-card p-8 border-none shadow-none">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20">
                            <Activity size={20} className="text-[#3b82f6]" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white leading-none mb-1">Daily Metro Ridership</h3>
                            <p className="text-[10px] text-white/30 font-medium uppercase tracking-widest">Network Flow Analytics</p>
                        </div>
                        <button className="text-[9px] text-white/50 ml-6 font-black uppercase tracking-[0.2em] border border-white/10 px-3 py-1 rounded-md hover:bg-white/5 transition-all">
                            Compared to Projected
                        </button>
                    </div>

                    <div className="flex bg-[#1a1e2e] p-1 rounded-xl border border-white/5 shadow-inner">
                        {['Month', 'Week', '24h'].map(tab => (
                            <button
                                key={tab}
                                className={`px-10 py-2 rounded-lg text-[10px] font-bold transition-all ${activeBottomTab === tab ? 'bg-[#3b82f6] text-white shadow-lg' : 'text-white/40 hover:text-white uppercase tracking-widest'}`}
                                onClick={() => setActiveBottomTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="h-72 w-full mt-4">
                    <ChartContainer config={chartConfig} className="h-full w-full">
                        <AreaChart data={dailyMetroData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorPink" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ff5794" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#ff5794" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorCyan" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00f5fb" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#00f5fb" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
                                padding={{ left: 20, right: 20 }}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 10 }}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Area
                                type="monotone"
                                dataKey="line1"
                                stroke="#ff5794"
                                strokeWidth={4}
                                fillOpacity={1}
                                fill="url(#colorPink)"
                            />
                            <Area
                                type="monotone"
                                dataKey="line2"
                                stroke="#00f5fb"
                                strokeWidth={4}
                                fillOpacity={1}
                                fill="url(#colorCyan)"
                            />
                        </AreaChart>
                    </ChartContainer>
                </div>
            </section>
        </div>
    );
}

function FilterGroup({ label, icon, children }: { label: string, icon: React.ReactNode, children: React.ReactNode }) {
    return (
        <div className="space-y-2">
            <div className="text-[11px] font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5">
                {label} <Info size={10} className="text-white/20 cursor-help" />
            </div>
            {children}
        </div>
    );
}
