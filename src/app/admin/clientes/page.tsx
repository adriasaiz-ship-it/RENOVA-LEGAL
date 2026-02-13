import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Hammer } from "lucide-react";

export default function ClientsPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-6">
            <div className="p-6 bg-muted rounded-full">
                <Hammer className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold">Gestión de Clientes</h1>
            <p className="text-lg text-muted-foreground max-w-md">
                Este módulo está en construcción. Próximamente podrás gestionar expedientes, documentación y estado de los casos.
            </p>
        </div>
    );
}
