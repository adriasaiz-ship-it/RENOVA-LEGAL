import { getLeads } from "@/app/actions";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lead } from "@prisma/client";

export const dynamic = 'force-dynamic';

export default async function LeadsPage() {
    const { leads, success } = await getLeads();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Gestión de Leads</h1>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                    {leads?.length || 0} Total
                </Badge>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Solicitudes Recientes</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Nombre</TableHead>
                                <TableHead>Contacto</TableHead>
                                <TableHead>Situación / Deuda</TableHead>
                                <TableHead>Estado</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {success && leads && leads.length > 0 ? (
                                (leads as Lead[]).map((lead) => (
                                    <TableRow key={lead.id}>
                                        <TableCell>{new Date(lead.createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell className="font-medium">{lead.name}</TableCell>
                                        <TableCell>
                                            <div className="text-sm">{lead.phone}</div>
                                            <div className="text-xs text-muted-foreground">{lead.email}</div>
                                        </TableCell>
                                        <TableCell className="max-w-xs truncate" title={lead.notes || ''}>
                                            {lead.notes ? lead.notes.split('\n').filter((l: string) => l.trim()).join(', ') : '-'}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={lead.status === 'NEW' ? 'default' : 'outline'}>
                                                {lead.status === 'NEW' ? 'Nuevo' : lead.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                        No hay leads registrados aún.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
