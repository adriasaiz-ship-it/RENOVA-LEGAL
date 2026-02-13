import { z } from "zod";

export const leadSchema = z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    email: z.string().email("Email inválido").optional().or(z.literal('')),
    phone: z.string().min(9, "Teléfono inválido"),
    situation: z.string().optional(),
    debtAmount: z.string().optional(),
    message: z.string().optional(),
    privacy: z.boolean().refine(val => val === true, "Debes aceptar la política de privacidad"),
});

export type LeadInput = z.infer<typeof leadSchema>;
