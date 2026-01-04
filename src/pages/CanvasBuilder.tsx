import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plane,
    Database,
    Grid,
    Layers,
    Plus,
    Info,
    X,
    Home,
    PieChart,
    BarChart3,
    Gauge,
    Table as TableIcon,
    List as ListIcon,
    Eye,
    Box,
    Type,
    ArrowRightCircle,
    Activity
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function CanvasBuilder() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Widgets');
    const [canvasTitle, setCanvasTitle] = useState('');

    return (
        <div className="flex flex-col h-screen bg-[#0e111d] text-white overflow-hidden font-sans">
            {/* Header */}
            <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#0b0e16]">
                <div className="flex items-center gap-3">
                    <div
                        onClick={() => navigate('/')}
                        className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-500 cursor-pointer hover:bg-blue-600/30 transition-all"
                    >
                        <Plane size={18} />
                    </div>
                    <h1 className="text-sm font-bold tracking-tight">Create Canvas</h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold shadow-lg shadow-blue-600/20">Primary</button>
                    <button className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold shadow-lg shadow-blue-600/20">Primary</button>
                    <button className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold shadow-lg shadow-blue-600/20">Primary</button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden p-6 gap-6">
                {/* Left Sidebar: Widgets */}
                <aside className="w-72 glass-card border border-white/5 bg-[#1a1e2e]/40 flex flex-col overflow-hidden">
                    <div className="p-5 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Database size={16} className="text-blue-500" />
                                <h2 className="text-xs font-bold text-white/80">Widget</h2>
                            </div>
                            <div className="flex items-center gap-1 opacity-20">
                                <Info size={12} />
                                <span className="text-[10px]">Text</span>
                            </div>
                        </div>

                        <div className="flex border-b border-white/5">
                            {['Widgets', 'Layers'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2 text-[11px] font-bold transition-all relative ${activeTab === tab ? 'text-white' : 'text-white/30'}`}
                                >
                                    {tab === 'Widgets' ? <Grid size={12} /> : <Layers size={12} />}
                                    {tab}
                                    {activeTab === tab && <motion.div layoutId="builder-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
                                </button>
                            ))}
                            <button className="p-2 text-white/20 hover:text-white"><Plus size={14} /></button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-6 space-y-2">
                        <WidgetButton icon={<PieChart size={14} />} label="Pie Chart" />
                        <WidgetButton icon={<Activity size={14} />} label="KPI / Metric Card" />
                        <WidgetButton icon={<BarChart3 size={14} />} label="Axis Chart" />
                        <WidgetButton icon={<Gauge size={14} />} label="Gauge" />
                        <WidgetButton icon={<TableIcon size={14} />} label="Data table" tag="Tab Item" />
                        <WidgetButton icon={<ListIcon size={14} />} label="List View" tag="Tab Item" />
                        <WidgetButton icon={<Eye size={14} />} label="Media Viewer" tag="Tab Item" />
                        <WidgetButton icon={<Box size={14} />} label="Container" tag="Tab Item" />
                        <WidgetButton icon={<Type size={14} />} label="Text" tag="Tab Item" />
                    </div>
                </aside>

                {/* Center: Canvas Area */}
                <main className="flex-1 flex flex-col gap-4">
                    {/* Canvas Header */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <FileText size={16} className="text-white/40" />
                                <span className="text-sm font-bold">Title</span>
                            </div>
                            <div className="flex items-center gap-1 opacity-20">
                                <Info size={12} />
                                <span className="text-[10px]">Text</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="px-4 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 hover:text-white flex items-center gap-2 transition-all">
                                Visualization <X size={12} className="opacity-40" />
                            </button>
                        </div>
                    </div>

                    {/* Canvas Grid */}
                    <div className="flex-1 glass-card border border-white/5 bg-[#0b0e16]/50 relative overflow-hidden flex flex-col">
                        <div className="flex border-b border-white/5 bg-[#1a1e2e]/20">
                            {['Tab Item', 'Tab Item', 'Tab Item'].map((tab, i) => (
                                <div key={i} className={`px-8 py-3 flex items-center gap-2 border-r border-white/5 text-[11px] font-bold ${i === 0 ? 'text-white border-b-2 border-b-blue-500 bg-blue-500/5' : 'text-white/20'}`}>
                                    <Home size={12} />
                                    {tab}
                                    <Info size={10} className="opacity-40" />
                                </div>
                            ))}
                        </div>

                        {/* Dot Grid Background */}
                        <div
                            className="flex-1"
                            style={{
                                backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)',
                                backgroundSize: '24px 24px'
                            }}
                        />
                    </div>
                </main>

                {/* Right Sidebar: Settings */}
                <aside className="w-80 space-y-6">
                    {/* Canvas Setting Card */}
                    <div className="glass-card border border-white/5 bg-[#1a1e2e]/40 p-6 space-y-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <ArrowRightCircle size={16} className="text-blue-500" />
                                <h2 className="text-xs font-bold text-white/80">Canvas Setting</h2>
                            </div>
                            <div className="flex items-center gap-1 opacity-20">
                                <Info size={12} />
                                <span className="text-[10px]">Text</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[11px] font-bold text-white/40 block">Canvas Title</label>
                            <input
                                className="w-full bg-[#0b0e16] border border-white/5 rounded-xl py-3 px-4 text-xs outline-none focus:border-blue-500/30 transition-all text-white/40"
                                placeholder="Canvas Title"
                                value={canvasTitle}
                                onChange={(e) => setCanvasTitle(e.target.value)}
                            />
                        </div>

                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <label className="text-[11px] font-bold text-white/40 block">Layout Template</label>
                            <div className="grid grid-cols-4 gap-2">
                                {['3:7', '5:5', '3:3:3', '6:4'].map(template => (
                                    <button key={template} className="py-3 rounded-xl bg-[#0b0e16] border border-white/5 text-[10px] font-bold text-white/30 hover:text-white hover:border-blue-500/30 transition-all">
                                        {template}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}

function WidgetButton({ icon, label, tag }: { icon: React.ReactNode, label: string, tag?: string }) {
    return (
        <div className="group flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/30 hover:bg-blue-600/5 transition-all cursor-grab active:cursor-grabbing">
            <div className="flex items-center gap-3">
                <div className="text-white/40 group-hover:text-blue-400">
                    {icon}
                </div>
                <span className="text-[11px] font-bold text-white/60 group-hover:text-white transition-colors">{label}</span>
            </div>
            <div className="flex items-center gap-2">
                {tag && <span className="text-[8px] font-bold text-white/20 border border-white/10 px-1.5 py-0.5 rounded uppercase">{tag}</span>}
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-30 transition-opacity">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    <X size={10} className="text-white" />
                </div>
            </div>
        </div>
    );
}

function FileText({ size, className }: { size: number, className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} width={size} height={size}>
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <line x1="10" y1="9" x2="8" y2="9" />
        </svg>
    );
}
