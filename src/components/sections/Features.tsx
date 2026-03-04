import { motion } from "framer-motion";
import { config } from "@/config";
import { Scale, Shield, Briefcase } from "lucide-react";

export function Features() {
    const { dynamicContent } = config;
    const { features } = dynamicContent;

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case "Scale": return <Scale className="w-8 h-8 text-[#D4AF37]" />;
            case "Shield": return <Shield className="w-8 h-8 text-[#D4AF37]" />;
            case "Briefcase": return <Briefcase className="w-8 h-8 text-[#D4AF37]" />;
            default: return <Scale className="w-8 h-8 text-[#D4AF37]" />;
        }
    };

    return (
        <section id="features" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="max-w-2xl">
                        <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                            Áreas de Práctica
                        </p>
                        <h2 className="text-4xl md:text-6xl font-display text-white leading-tight">
                            Especialización <span className="text-[#D4AF37] italic">Jurídica</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
                    {features.map((area: any, index: number) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative p-12 bg-[#0F1216] hover:bg-[#161a21] transition-all duration-700"
                        >
                            <div className="mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                                {getIcon(area.icon)}
                            </div>

                            <h3 className="text-2xl font-display text-white mb-6 group-hover:text-[#D4AF37] transition-colors">
                                {area.title}
                            </h3>

                            <div className="space-y-4">
                                <p className="text-zinc-400 font-sans font-light text-base leading-relaxed">
                                    {area.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}