import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { config } from "@/config";

export function Contact() {
    const { contact } = config;

    return (
        <section id="contact" className="relative py-32 bg-[#0F1216]">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Info */}
                    <div>
                        <h2 className="text-5xl font-display text-white mb-12">
                            Contacto <span className="text-[#D4AF37]">Directo</span>
                        </h2>

                        <div className="space-y-10 mb-16">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Ubicación</h4>
                                    <p className="text-zinc-400 leading-relaxed max-w-xs">{contact.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Teléfono</h4>
                                    <a href={`tel:${contact.phone}`} className="text-zinc-400 hover:text-white transition-colors">{contact.phone}</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Email</h4>
                                    <a href={`mailto:${contact.email}`} className="text-zinc-400 hover:text-white transition-colors">{contact.email}</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Visual */}
                    <div className="h-[500px] w-full bg-zinc-900 relative overflow-hidden rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                         <iframe 
                            src={contact.mapEmbed} 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}