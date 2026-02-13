import Link from "next/link";
import { Scale, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-muted/50 border-t pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                            <Scale className="h-6 w-6" />
                            <span>RenovaLegal</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Expertos en la Ley de la Segunda Oportunidad. Te ayudamos a empezar de cero.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Enlaces Rápidos</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/" className="text-muted-foreground hover:text-primary">
                                    Inicio
                                </Link>
                            </li>
                            <li>
                                <Link href="/servicios/ley-segunda-oportunidad" className="text-muted-foreground hover:text-primary">
                                    Ley de Segunda Oportunidad
                                </Link>
                            </li>
                            <li>
                                <Link href="/sobre-nosotros" className="text-muted-foreground hover:text-primary">
                                    Sobre Nosotros
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-muted-foreground hover:text-primary">
                                    Blog
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/aviso-legal" className="text-muted-foreground hover:text-primary">
                                    Aviso Legal
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacidad" className="text-muted-foreground hover:text-primary">
                                    Política de Privacidad
                                </Link>
                            </li>
                            <li>
                                <Link href="/cookies" className="text-muted-foreground hover:text-primary">
                                    Política de Cookies
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold mb-4">Contacto</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <Phone className="h-4 w-4" />
                                <span>900 000 000</span>
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <Mail className="h-4 w-4" />
                                <span>contacto@renovalegal.es</span>
                            </li>
                            <li className="flex items-start gap-2 text-muted-foreground">
                                <MapPin className="h-4 w-4 mt-1" />
                                <span>C/ Ejemplo 123, Madrid</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} RenovaLegal. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
