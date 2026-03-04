export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "b9be72ba-ad3b-4f4f-bafe-039719765a91",
    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    // External Links
    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "#",

    // Analytics Webhook Configuration
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // Contact Information
    contact: {
        phone: "+52 618 221 5062",
        email: "contacto@despachodelgado.com",
        address: "Av Francisco Sarabia 731 a, Zona Centro, 34000 Durango, Dgo., México",
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3644.058768652366!2d-104.67450532396558!3d24.02105957848698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869bc8164e6225ab%3A0x928fd03c5f0c4b04!2sDespacho%20Jur%C3%ADdico%20y%20Asociados%20Lic.%20Alonso%20Delgado%20Ba%C3%B1uelos%2C%20Durango.%20Mex.!5e0!3m2!1ses-419!2smx!4v1709123456789!5m2!1ses-419!2smx"
    },

    // Dynamic Content (Architecture of Persuasion)
    dynamicContent: {
        city: "Durango",
        localAnchor: "Zona Centro",
        hero: {
            headline: "Justicia y Respaldo Legal con Resultados Comprobados",
            subheadline: "Protegiendo sus intereses con la máxima diligencia y profesionalismo en Durango.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
            cta: "CONTACTAR AHORA"
        },
        features: [
            {
                title: "Derecho Civil y Resolución de Conflictos",
                desc: "Estrategias efectivas para la protección de su patrimonio y resolución de disputas.",
                icon: "Scale"
            },
            {
                title: "Defensa Penal Especializada",
                desc: "Representación legal rigurosa con un enfoque en resultados favorables.",
                icon: "Shield"
            },
            {
                title: "Litigio Administrativo y Corporativo",
                desc: "Asesoría integral para empresas y particulares ante instancias administrativas.",
                icon: "Briefcase"
            }
        ]
    },

    // Real Testimonials Data
    testimonials: [
        {
            name: "Alonso Delgado",
            role: "Cliente",
            text: "Excelente servicio y profesionalismo absoluto.",
            tags: ["Profesionalismo"]
        },
        {
            name: "Gricelda Muñoz",
            role: "Cliente",
            text: "Atención personalizada y resolución efectiva.",
            tags: ["Efectividad"]
        }
    ]
};