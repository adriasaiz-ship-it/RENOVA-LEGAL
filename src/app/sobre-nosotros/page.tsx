import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Scale } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Sobre RenovaLegal</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        Somos un despacho de abogados comprometido con las segundas oportunidades.
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="py-16">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div className="bg-muted h-64 md:h-96 rounded-xl flex items-center justify-center text-muted-foreground border">
                        Foto del Equipo / Despacho (Placeholder)
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Nuestra Historia</h2>
                        <p className="text-lg text-muted-foreground mb-4">
                            RenovaLegal nació en 2015 con una misión clara: democratizar el acceso a la justicia para aquellos que han sufrido un revés económico.
                        </p>
                        <p className="text-lg text-muted-foreground mb-4">
                            Entendemos que detrás de cada deuda hay una historia humana. Por eso, no solo gestionamos expedientes; acompañamos a personas en su proceso de recuperación financiera y personal.
                        </p>
                        <p className="text-lg text-muted-foreground">
                            Hemos ayudado a más de 500 familias y autónomos a cancelar sus deudas, logrando una tasa de éxito del 98% en los procedimientos de Ley de Segunda Oportunidad.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Nuestros Valores</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                    <Users className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Empatía</h3>
                                <p className="text-muted-foreground">Escuchamos sin juzgar. Sabemos por lo que estás pasando y estamos aquí para ayudarte.</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                    <Scale className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Justicia</h3>
                                <p className="text-muted-foreground">Luchamos para que la ley se aplique en tu favor con todo el rigor necesario.</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                    <Award className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Excelencia</h3>
                                <p className="text-muted-foreground">Nos formamos continuamente para ofrecerte la mejor defensa legal posible.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Nuestro Equipo</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { name: "María García", role: "Socia Fundadora", spec: "Especialista en Derecho Concursal" },
                            { name: "Juan Pérez", role: "Abogado Senior", spec: "Experto en Ley Segunda Oportunidad" },
                            { name: "Laura López", role: "Abogada", spec: "Gestión de deuda y mediación" },
                            { name: "Carlos Ruiz", role: "Asesor Financiero", spec: "Reestructuración de deuda" },
                        ].map((member, i) => (
                            <div key={i} className="text-center group">
                                <div className="bg-muted w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-2 border-transparent group-hover:border-primary transition-colors flex items-center justify-center">
                                    <span className="text-muted-foreground text-xs">Foto</span>
                                </div>
                                <h3 className="font-bold text-lg">{member.name}</h3>
                                <p className="text-primary font-medium text-sm">{member.role}</p>
                                <p className="text-muted-foreground text-sm mt-1">{member.spec}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-primary text-primary-foreground text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-6">Conoce al equipo que cambiará tu vida</h2>
                    <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8" asChild>
                        <Link href="/contacto">Contactar Ahora</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}
