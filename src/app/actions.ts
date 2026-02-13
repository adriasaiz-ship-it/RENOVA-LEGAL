'use server'

import prisma from "@/lib/prisma";
import { leadSchema, LeadInput } from "@/lib/schemas";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function createLead(data: LeadInput) {
    const result = leadSchema.safeParse(data);

    if (!result.success) {
        return { success: false, error: result.error.flatten() };
    }

    try {
        const lead = await prisma.lead.create({
            data: {
                name: data.name,
                email: data.email || null,
                phone: data.phone,
                notes: `Situación: ${data.situation || 'N/A'}\nDeuda aprox: ${data.debtAmount || 'N/A'}\nMensaje: ${data.message || ''}`,
                source: 'WEB_FORM',
            },
        });

        // Enviar notificación por email solo si la clave no es el placeholder
        const apiKey = process.env.RESEND_API_KEY;
        if (apiKey && apiKey !== "re_tu_clave_aqui") {
            try {
                await resend.emails.send({
                    from: 'RenovaLegal Web <onboarding@resend.dev>',
                    to: 'contacto.renovalegal@gmail.com',
                    subject: 'Nuevo Lead: ' + data.name,
                    html: `
                        <h1>Nueva solicitud recibida</h1>
                        <p><strong>Nombre:</strong> ${data.name}</p>
                        <p><strong>Teléfono:</strong> ${data.phone}</p>
                        <p><strong>Email:</strong> ${data.email || 'No proporcionado'}</p>
                        <p><strong>Situación:</strong> ${data.situation || 'N/A'}</p>
                        <p><strong>Deuda aprox:</strong> ${data.debtAmount || 'N/A'}</p>
                        <p><strong>Mensaje:</strong> ${data.message || 'Sin mensaje'}</p>
                        <hr>
                        <p><a href="http://localhost:3000/admin/leads">Ver todos los leads en el panel</a></p>
                    `
                });
            } catch (emailError) {
                console.error("Error sending email:", emailError);
            }
        }

        return { success: true, leadId: lead.id };
    } catch (error: any) {
        console.error("Error creating lead:", error);
        return { success: false, error: "Error al guardar el contacto: " + (error.message || "Error desconocido") };
    }
}

export async function getLeads() {
    try {
        const leads = await prisma.lead.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return { success: true, leads };
    } catch (error) {
        console.error("Error fetching leads:", error);
        return { success: false, leads: [] };
    }
}

