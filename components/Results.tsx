'use client';

import { useState } from 'react';
import { Lightbulb, DollarSign, Users, AlertTriangle, HelpCircle, Sparkles, ArrowRight, Loader2 } from 'lucide-react';

interface AnalysisResult {
    core_value_prop: string;
    revenue_mechanics: string;
    target_audience_clues: string;
    missing_components: string;
}

interface Solution {
    title: string;
    description: string;
    impact: string;
}

interface ResultsProps {
    data: AnalysisResult;
}

export default function Results({ data }: ResultsProps) {
    const [fixing, setFixing] = useState(false);
    const [solutions, setSolutions] = useState<Solution[] | null>(null);

    const handleFixIt = async () => {
        setFixing(true);
        try {
            const res = await fetch('/api/fix-portfolio', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    missingComponents: data.missing_components,
                    context: data.core_value_prop
                })
            });
            const result = await res.json();
            if (result.solutions) {
                setSolutions(result.solutions);
            }
        } catch (error) {
            console.error("Failed to generate solutions", error);
            alert("Failed to generate solutions. Please try again.");
        } finally {
            setFixing(false);
        }
    };

    const cards = [
        {
            title: "Core Value Proposition",
            tooltip: "The main promise you make to your users. Why should they care?",
            icon: <Lightbulb className="w-6 h-6 text-amber-400" />,
            content: data.core_value_prop,
            gradient: "from-amber-500 to-yellow-500",
            iconBg: "bg-amber-500/10",
            border: "border-amber-500/20"
        },
        {
            title: "Revenue Mechanics",
            tooltip: "How this product captures value. Essential for business viability.",
            icon: <DollarSign className="w-6 h-6 text-emerald-400" />,
            content: data.revenue_mechanics,
            gradient: "from-emerald-500 to-green-500",
            iconBg: "bg-emerald-500/10",
            border: "border-emerald-500/20"
        },
        {
            title: "Target Audience",
            tooltip: "Who this is designed for. Specificity builds trust.",
            icon: <Users className="w-6 h-6 text-blue-400" />,
            content: data.target_audience_clues,
            gradient: "from-blue-500 to-indigo-500",
            iconBg: "bg-blue-500/10",
            border: "border-blue-500/20"
        },
        {
            title: "Missing Components",
            tooltip: "Critical business elements that are absent. Fixing these improves conversion.",
            icon: <AlertTriangle className="w-6 h-6 text-rose-400" />,
            content: data.missing_components,
            gradient: "from-rose-500 to-red-500",
            iconBg: "bg-rose-500/10",
            border: "border-rose-500/20",
            isActionable: true
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className={`group relative glass-card rounded-2xl p-7 border ${card.border} hover:border-white/30 transition-all duration-300 hover:scale-[1.02] flex flex-col`}
                    style={{
                        animationDelay: `${index * 100}ms`
                    }}
                >
                    {/* Gradient Glow on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                    {/* Content */}
                    <div className="relative flex-1">
                        {/* Icon and Title */}
                        <div className="flex items-center gap-4 mb-4">
                            <div className={`p-3 rounded-xl ${card.iconBg} backdrop-blur-sm group-hover:scale-110 transition-transform duration-300`}>
                                {card.icon}
                            </div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-xl font-bold text-white">
                                    {card.title}
                                </h3>
                                {/* Tooltip */}
                                <div className="group/tooltip relative" tabIndex={0}>
                                    <HelpCircle className="w-4 h-4 text-slate-500 hover:text-white cursor-help transition-colors" />
                                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 p-2 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg text-xs text-slate-200 opacity-0 group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl">
                                        {card.tooltip}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content Text */}
                        <p className="text-slate-300 leading-relaxed mb-6">
                            {card.content}
                        </p>

                        {/* Fix It Mode Action */}
                        {card.isActionable && !solutions && (
                            <button
                                onClick={handleFixIt}
                                disabled={fixing}
                                className="w-full mt-auto py-3 px-4 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-xl flex items-center justify-center gap-2 text-rose-300 font-medium transition-all group/btn"
                            >
                                {fixing ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Generating Ideas...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-4 h-4" />
                                        Generate Fix Ideas
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        )}

                        {/* Solutions Display */}
                        {card.isActionable && solutions && (
                            <div className="mt-4 space-y-3 animate-fade-in-up">
                                <div className="text-sm font-semibold text-rose-300 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" />
                                    AI Suggested Improvements
                                </div>
                                {solutions.map((sol, i) => (
                                    <div key={i} className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-lg">
                                        <h4 className="text-white font-medium text-sm mb-1">{sol.title}</h4>
                                        <p className="text-xs text-slate-400 mb-2">{sol.description}</p>
                                        <div className="text-[10px] uppercase tracking-wider font-bold text-rose-400/80">
                                            Impact: {sol.impact}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Bottom Accent Line */}
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient} opacity-50 group-hover:opacity-100 transition-opacity`} />
                </div>
            ))}
        </div>
    );
}
