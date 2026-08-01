import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Paperclip } from 'lucide-react';

interface Feature3DCardProps {
    title: string;
    description: string;
    icon: React.ElementType;
    color: string;
    stats?: string;
    tags?: string[];
    slug: string;
}

const Feature3DCard: React.FC<Feature3DCardProps> = ({ title, description, icon: Icon, color, stats, tags, slug }) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d",
            }}
            className="relative h-full w-full rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-5 sm:p-6 shadow-sm transition-shadow hover:shadow-xl hover:border-purple-500/30 group"
        >
            <div
                style={{
                    transform: "translateZ(75px)",
                    transformStyle: "preserve-3d",
                }}
                className={`mb-4 sm:mb-0 sm:absolute sm:-top-6 sm:-right-6 h-14 w-14 sm:h-20 sm:w-20 rounded-2xl ${color} flex items-center justify-center shadow-lg`}
            >
                <Icon className={`w-7 h-7 sm:w-10 sm:h-10 text-white`} />
            </div>
            <div style={{ transform: "translateZ(50px)" }} className="sm:mt-8">
                <div className="flex flex-row items-start mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
                    <Link
                        to={`/features/${slug}`}
                        className="inline-flex items-center gap-1 ml-4 mt-1.5 text-sm font-bold text-purple-500 hover:text-purple-500/80 transition-colors whitespace-nowrap group-hover:translate-x-1"
                    >
                        <Paperclip className="w-4 h-4" />
                    </Link>
                </div>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed mb-4">
                    {description}
                </p>

                {/* Additional Info */}
                <div className="flex flex-col gap-3">
                    {stats && (
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-bold ${color.replace('bg-', 'text-')} bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 px-3 py-1 rounded-full`}>
                                {stats}
                            </span>
                        </div>
                    )}

                    {tags && tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag, i) => (
                                <span key={i} className="text-xs font-medium text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-1 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Glossy overlay removed for cleaner Odoo style */}
        </motion.div>
    );
};

export default Feature3DCard;
