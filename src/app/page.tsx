import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { HeartHandshake, ShieldCheck, TrendingUp, UserCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-bg-pattern.svg')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Con la Ley de la Segunda Oportunidad,<br className="hidden md:inline" /> tus deudas pueden desaparecer.
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            RenovaLegal te guía paso a paso para cancelar tus deudas legalmente y empezar una nueva vida. Recupera tu tranquilidad hoy mismo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8">
              <Link href="/contacto">Estudio gratuito de tu caso</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 text-lg px-8">
              <Link href="/servicios/ley-segunda-oportunidad">Más información</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">¿Por qué elegir RenovaLegal?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: UserCheck, title: "Experiencia", desc: "Abogados especializados con años de experiencia en la Ley de la Segunda Oportunidad." },
              { icon: ShieldCheck, title: "Transparencia", desc: "Sin letra pequeña. Te explicamos los costes y el proceso desde el primer día." },
              { icon: HeartHandshake, title: "Acompañamiento", desc: "Estamos contigo en cada paso, gestionando todo el papeleo y los trámites judiciales." },
              { icon: TrendingUp, title: "Alta Tasa de Éxito", desc: "Nuestro enfoque riguroso maximiza las posibilidades de cancelar el 100% de tus deudas." },
            ].map((item, i) => (
              <Card key={i} className="text-center hover:shadow-lg transition-shadow border-none shadow-md">
                <CardContent className="pt-6">
                  <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">¿Cómo funciona la Ley de la Segunda Oportunidad?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-border -z-10" />

            {[
              { step: "1", title: "Estudio Gratuito", desc: "Analizamos tu situación financiera para confirmar si cumples los requisitos." },
              { step: "2", title: "Recopilación", desc: "Reunimos toda la documentación necesaria de tus deudas y activos." },
              { step: "3", title: "Presentación", desc: "Presentamos la solicitud ante el juzgado o notario competente." },
              { step: "4", title: "Exoneración", desc: "El juez dicta la cancelación de tus deudas (BEPI) y empiezas de cero." },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center bg-background">
                <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold mb-6 border-4 border-background">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/servicios/ley-segunda-oportunidad">Ver el proceso detallado</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Casos de Éxito</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Carlos M.", debt: "45.000€", quote: "No veía salida a mis deudas tras cerrar mi negocio. RenovaLegal me devolvió la esperanza en menos de un año." },
              { name: "Ana P.", debt: "28.000€", quote: "El trato fue excelente. Me explicaron todo y siempre estuvieron disponibles. Ahora vivo tranquila." },
              { name: "Javier R.", debt: "60.000€", quote: "Pensé que perdería mi casa, pero logramos un acuerdo gracias al equipo. Profesionales de verdad." },
            ].map((t, i) => (
              <Card key={i} className="bg-background border-none shadow-sm">
                <CardContent className="pt-6">
                  <div className="flex gap-1 text-secondary mb-4">
                    {[1, 2, 3, 4, 5].map(star => (
                      <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                    ))}
                  </div>
                  <p className="italic text-muted-foreground mb-4">&quot;{t.quote}&quot;</p>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-primary font-medium">Deuda cancelada: {t.debt}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-8">Preguntas Frecuentes</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>¿Qué es la Ley de la Segunda Oportunidad?</AccordionTrigger>
              <AccordionContent>
                Es un mecanismo legal que permite a particulares y autónomos cancelar sus deudas cuando no pueden pagarlas, siempre que cumplan ciertos requisitos de buena fe.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>¿Cuánto tiempo tarda el proceso?</AccordionTrigger>
              <AccordionContent>
                La duración varía según el juzgado y la complejidad del caso, pero generalmente oscila entre 6 y 18 meses.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>¿Perderé mi casa o mi coche?</AccordionTrigger>
              <AccordionContent>
                No necesariamente. Depende del valor de los bienes y de la deuda. En muchos casos es posible conservar la vivienda habitual si se cumplen ciertas condiciones.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>¿Cuánto cuesta el procedimiento?</AccordionTrigger>
              <AccordionContent>
                Ofrecemos facilidades de pago y un presupuesto cerrado tras el estudio gratuito de tu caso. Contacta con nosotros para más detalles.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para empezar de cero?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            No dejes que las deudas controlen tu vida. El estudio es 100% gratuito y sin compromiso.
          </p>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-xl px-10 py-6 h-auto transition-transform hover:scale-105">
            <Link href="/contacto">Solicitar Estudio Gratuito</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
