import React, { useRef } from 'react';
import { GlassCard } from '../../components/GlassCard/GlassCard';
import { X, Calendar, MapPin, Target, ShieldAlert, FileDown, Activity } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const IncidentDetail = ({ scan, onClose }) => {
    const reportRef = useRef();

    if (!scan) return null;

    const handleExportPDF = async () => {
        if (!reportRef.current) return;
        try {
            const canvas = await html2canvas(reportRef.current, { scale: 2, useCORS: true, backgroundColor: '#0f172a' });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            
            // Add watermark
            pdf.setTextColor(150);
            pdf.setFontSize(40);
            pdf.text('AI-CCTV OFFICIAL RECORD', pdfWidth / 2, pdfHeight / 2, { angle: 45, align: 'center', opacity: 0.1 });
            
            pdf.save(`Incident-Report-${scan.id}.pdf`);
        } catch (err) {
            console.error('PDF generation error', err);
        }
    };

    // Helper to format date if string
    const formattedDate = isNaN(new Date(scan.date).getTime()) 
        ? scan.date 
        : new Date(scan.date).toLocaleString();

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <GlassCard className="!p-8 shadow-2xl border-cyan-500/30">
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-all"
                    >
                        <X size={24} />
                    </button>

                    <div ref={reportRef} className="space-y-6">
                        {/* Header */}
                        <div className="border-b border-slate-700 pb-6 flex justify-between items-start">
                            <div>
                                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                    <ShieldAlert className="text-red-500" />
                                    Incident Report: {scan.id}
                                </h2>
                                <div className="mt-3 flex gap-4 text-sm text-slate-400">
                                    <span className="flex items-center gap-1"><Calendar size={16}/> {formattedDate}</span>
                                    <span className="flex items-center gap-1"><MapPin size={16}/> {scan.location}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">Confidence</p>
                                <span className={`text-3xl font-bold ${scan.threatScore > 80 ? 'text-red-500' : 'text-orange-500'}`}>
                                    {scan.threatScore}%
                                </span>
                            </div>
                        </div>

                        {/* Content Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Photo Thumbnail */}
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                    <Target size={16} /> Key Frame Analysis
                                </h3>
                                <div className="aspect-video bg-black rounded-lg overflow-hidden border border-slate-700 shadow-lg relative">
                                    <img 
                                        src={scan.photoUrl || `https://picsum.photos/seed/${scan.id}/800/450`} 
                                        alt="Incident Thumbnail" 
                                        className="w-full h-full object-cover"
                                        crossOrigin="anonymous"
                                    />
                                    <div className="absolute top-3 right-3 bg-red-500/90 text-white text-xs font-bold px-3 py-1 rounded shadow text-center border border-red-400 animate-pulse">
                                        {scan.type}
                                    </div>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                        <Activity size={16} /> Activity Log
                                    </h3>
                                    <div className="space-y-3">
                                        {scan.incidents.map((inc, i) => (
                                            <div key={i} className="flex gap-3 bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                                                <div className="text-cyan-400 font-mono text-sm bg-cyan-900/40 px-2 py-1 h-fit rounded">{inc.timestamp}</div>
                                                <div>
                                                    <p className="text-sm text-slate-200">{inc.description}</p>
                                                    <p className="text-xs text-slate-500 mt-1 uppercase">Severity: <span className={inc.severity === 'CRITICAL' ? 'text-red-400' : 'text-orange-400'}>{inc.severity}</span></p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                                    <h4 className="text-sm font-medium text-slate-300 mb-2">System Status</h4>
                                    <div className="flex justify-between text-sm text-slate-400">
                                        <span>Status: <span className="text-green-400">{scan.status}</span></span>
                                        <span>Duration: {scan.duration}s</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end gap-4">
                        <button 
                            onClick={onClose}
                            className="px-6 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
                        >
                            Close
                        </button>
                        <button 
                            onClick={handleExportPDF}
                            className="btn-primary flex items-center gap-2 px-6 py-2"
                        >
                            <FileDown size={18} />
                            Download Official Report PDF
                        </button>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};
