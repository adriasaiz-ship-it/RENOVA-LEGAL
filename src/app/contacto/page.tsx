import { ContactForm } from "@/components/forms/ContactForm";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Contacta con nosotros</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        Estamos aquí para ayudarte. Solicita tu estudio gratuito o haznos cualquier consulta.
                    </p>
                </div>
            </section>

            <section className="py-16 container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Información de Contacto</h2>
                            <p className="text-muted-foreground text-lg mb-8">
                                Puedes visitarnos en nuestras oficinas, llamarnos o escribirnos. Te atenderemos con la máxima confidencialidad.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <Phone className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Teléfono</h3>
                                    <p className="text-muted-foreground">900 000 000</p>
                                    <p className="text-sm text-muted-foreground">Lunes a Viernes de 9:00 a 19:00</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Email</h3>
                                    <p className="text-muted-foreground">contacto@renovalegal.es</p>
                                    <p className="text-sm text-muted-foreground">Respuesta en menos de 24h</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <MapPin className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Oficinas</h3>
                                    <p className="text-muted-foreground">C/ Ejemplo 123, 1º Izq.</p>
                                    <p className="text-muted-foreground">28000 Madrid, España</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <Clock className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Horario</h3>
                                    <p className="text-muted-foreground">Lunes - Jueves: 9:00 - 18:00</p>
                                    <p className="text-muted-foreground">Viernes: 9:00 - 15:00</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-muted h-64 rounded-xl flex items-center justify-center text-muted-foreground border">
                            Does not load external map to respect privacy (Placeholder)
                        </div>
                    </div>

                    {/* Form */}
                    <div>
                        <ContactForm />
                    </div>
                </div>
            </section>
        </div>
    );
}
