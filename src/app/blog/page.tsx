import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function BlogPage() {
    const articles = [
        {
            title: "Claves para entender la Ley de Segunda Oportunidad en 2026",
            excerpt: "Todo lo que necesitas saber sobre las últimas reformas y cómo te afectan si estás pensando en cancelar tus deudas.",
            date: "10 Feb 2026",
            category: "Guías Legales"
        },
        {
            title: "¿Puedo mantener mi vivienda habitual tras el concurso?",
            excerpt: "Analizamos los casos en los que la jurisprudencia permite conservar la casa familiar a pesar de acogerte a la LSO.",
            date: "05 Feb 2026",
            category: "Resolución de Dudas"
        },
        {
            title: "Diferencias entre reestructuración y exoneración de deuda",
            excerpt: "¿Es mejor intentar pagar poco a poco o cancelar todo? Te explicamos las ventajas e inconvenientes de cada vía.",
            date: "28 Ene 2026",
            category: "Consejos Financieros"
        },
        {
            title: "El fin de los ficheros de morosidad: ASNEF y RAI",
            excerpt: "Cómo la Ley de la Segunda Oportunidad te ayuda a salir de las listas de morosos de forma definitiva.",
            date: "15 Ene 2026",
            category: "Recuperación"
        },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog de Actualidad</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        Artículos, noticias y consejos legales para recuperar tu libertad financiera.
                    </p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article, i) => (
                            <Card key={i} className="flex flex-col h-full hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wide">{article.category}</div>
                                    <CardTitle className="text-xl leading-tight hover:text-primary transition-colors cursor-pointer">
                                        <Link href="#">{article.title}</Link>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <p className="text-muted-foreground">{article.excerpt}</p>
                                </CardContent>
                                <CardFooter className="flex justify-between items-center border-t pt-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        <span>{article.date}</span>
                                    </div>
                                    <Button variant="link" className="p-0 h-auto font-semibold">Leer más</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
