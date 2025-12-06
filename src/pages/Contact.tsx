import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "dev.zacknmr28@gmail.com",
    href: "mailto:dev.zacknmr28@gmail.com",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "San Miguel, El Salvador",
    href: null,
  },
  {
    icon: Clock,
    label: "Respuesta",
    value: "24-48 horas",
    href: null,
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-skin-fill">
      <Navbar />
      <main className="pt-24 md:pt-32 pb-20">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
            <span className="text-sm font-medium text-skin-hue uppercase tracking-wider">
              Contacto
            </span>
            <h1 className="section-title text-skin-base">
              Trabajemos juntos
            </h1>
            <p className="section-subtitle mx-auto text-skin-muted">
              ¿Tienes un proyecto, una idea o simplemente quieres saludar? 
              Me encantaría escucharte.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8 animate-fade-up">
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-skin-hue/10 flex items-center justify-center flex-shrink-0">
                      <item.icon size={22} className="text-skin-hue" />
                    </div>
                    <div>
                      <p className="text-sm text-skin-muted mb-1">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-medium text-skin-base hover:text-skin-hue transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-medium text-skin-base">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick message CTA */}
              <div className="bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg p-6 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-skin-hue/10 flex items-center justify-center">
                  <MessageCircle size={22} className="text-skin-hue" />
                </div>
                <h3 className="font-display font-semibold text-skin-base">
                  ¿Prefieres WhatsApp?
                </h3>
                <p className="text-sm text-skin-muted">
                  También puedes escribirme directamente por WhatsApp para una 
                  respuesta más rápida.
                </p>
                <a
                  href="https://wa.me/50370000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-transparent text-skin-base border border-skin-muted hover:bg-skin-button-muted transition-colors font-medium w-full text-sm"
                >
                  Enviar mensaje
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 animate-fade-up animation-delay-200">
              <div className="bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg p-6 md:p-8">
                <h2 className="font-display text-xl font-semibold text-skin-base mb-6">
                  Envíame un mensaje
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
