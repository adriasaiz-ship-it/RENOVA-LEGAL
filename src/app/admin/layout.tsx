import Link from "next/link";
import { LayoutDashboard, Users, FileText, Settings, Shield } from "lucide-react";

export default function AdminLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex min-h-screen bg-muted/20">
            {/* Sidebar */}
            <aside className="w-64 bg-card border-r hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <Link href="/admin" className="flex items-center gap-2 font-bold text-xl text-primary">
                        <Shield className="h-6 w-6" />
                        <span>RenovaAdmin</span>
                    </Link>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors">
                        <LayoutDashboard className="h-5 w-5" />
                        Dashboard
                    </Link>
                    <Link href="/admin/leads" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors">
                        <Users className="h-5 w-5" />
                        Leads
                    </Link>
                    <Link href="/admin/clientes" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors">
                        <FileText className="h-5 w-5" />
                        Clientes
                    </Link>
                    <div className="pt-4 mt-4 border-t">
                        <Link href="/admin/configuracion" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors">
                            <Settings className="h-5 w-5" />
                            Configuración
                        </Link>
                    </div>
                </nav>
                <div className="p-4 border-t text-xs text-muted-foreground text-center">
                    v1.0.0
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
