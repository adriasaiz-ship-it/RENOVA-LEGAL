import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, AlertCircle, FileText, Shield } from "lucide-react";

export default function ServicePage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Ley de la Segunda Oportunidad</h1>
                    <p className="text-xl max-w-3xl mx-auto opacity-90">
                        El mecanismo legal que te permite cancelar tus deudas y empezar de nuevo si no puedes pagarlas.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-16">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">¿Qué es exactamente?</h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            La Ley de la Segunda Oportunidad es un procedimiento administrativo y judicial regulado en España que permite a particulares y autónomos
                            renegociar sus deudas o, en caso de insolvencia, cancelarlas total o parcialmente (Exoneración del Pasivo Insatisfecho o BEPI).
                        </p>
                        <p className="text-lg text-muted-foreground">
                            El objetivo es que una persona física, a pesar de haber tenido un fracaso económico empresarial o personal, tenga la posibilidad
                            de encarrilar nuevamente su vida e incluso de arriesgarse a nuevas iniciativas.
                        </p>
                    </div>
                    <div className="bg-muted p-8 rounded-lg">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Shield className="text-primary h-6 w-6" />
                            Beneficios Inmediatos
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Paralización de ejecuciones y embargos.",
                                "Suspensión del devengo de intereses.",
                                "Posibilidad de cancelar hasta el 100% de la deuda.",
                                "Salida de ficheros de morosidad (ASNEF, RAI...).",
                                "Oportunidad de empezar de cero."
                            ].map((benefit, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <Check className="text-green-600 mt-1 h-5 w-5 shrink-0" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Requirements */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Requisitos para acogerse</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <UserCheckIcon className="h-6 w-6 text-primary" />
                                    Buena Fe
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                El deudor debe actuar de buena fe. No haber sido declarado culpable en el concurso ni condenado por delitos económicos o contra el patrimonio en los últimos 10 años.
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <AlertCircle className="h-6 w-6 text-primary" />
                                    Insolvencia
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                Debes demostrar que no puedes hacer frente a tus deudas con tus ingresos y patrimonio actuales. La insolvencia debe ser actual o inminente.
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="h-6 w-6 text-primary" />
                                    Deuda Múltiple
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                Tener deudas con al menos dos acreedores diferentes (bancos, proveedores, Hacienda, Seguridad Social, etc.). El importe no debe superar los 5 millones de euros.
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center">
                <div className="container mx-auto px-4 max-w-2xl">
                    <h2 className="text-3xl font-bold mb-6">¿Cumples los requisitos?</h2>
                    <p className="text-lg text-muted-foreground mb-8">
                        Si tienes dudas, nuestro equipo de abogados analizará tu caso gratuitamente para confirmarte si puedes acogerte a la Ley.
                    </p>
                    <Button size="lg" className="text-xl px-10 py-6 h-auto" asChild>
                        <Link href="/contacto">Hacer Estudio Gratuito</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}

function UserCheckIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <polyline points="16 11 18 13 22 9" />
        </svg>
    )
}
