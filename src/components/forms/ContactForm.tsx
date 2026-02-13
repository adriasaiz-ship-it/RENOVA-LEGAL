'use client'

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, LeadInput } from "@/lib/schemas";
import { createLead } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";
import Link from "next/link";

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<LeadInput>({
        resolver: zodResolver(leadSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            situation: "",
            debtAmount: "",
            message: "",
            privacy: false,
        },
    });

    async function onSubmit(data: LeadInput) {
        setIsSubmitting(true);
        setError(null);
        try {
            const result = await createLead(data);
            if (result.success) {
                setIsSuccess(true);
                form.reset();
            } else {
                setError(typeof result.error === 'string' ? result.error : "Error al enviar el formulario");
            }
        } catch {
            setError("Ocurrió un error inesperado.");
        } finally {
            setIsSubmitting(false);
        }
    }

    if (isSuccess) {
        return (
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                <div className="flex justify-center mb-4">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-800 mb-2">¡Mensaje Recibido!</h3>
                <p className="text-green-700">
                    Gracias por contactar con RenovaLegal. Hemos recibido tus datos correctamente.
                    Uno de nuestros abogados analizará tu caso y te contactará en menos de 24 horas laborables.
                </p>
                <Button onClick={() => setIsSuccess(false)} variant="outline" className="mt-6 border-green-600 text-green-700 hover:bg-green-100">
                    Enviar otro mensaje
                </Button>
            </div>
        );
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-card p-6 md:p-8 rounded-xl shadow-lg border">
                <h3 className="text-2xl font-bold mb-2">Estudio Gratuito</h3>
                <p className="text-muted-foreground mb-6">Completa el formulario y te diremos si puedes cancelar tus deudas.</p>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-200">
                        {error}
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nombre completo *</FormLabel>
                                <FormControl>
                                    <Input placeholder="Tu nombre" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Teléfono *</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: 600 000 000" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email (Opcional)</FormLabel>
                            <FormControl>
                                <Input placeholder="tu@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="debtAmount"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Deuda Aproximada</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona cantidad" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="menos-10k">Menos de 10.000€</SelectItem>
                                        <SelectItem value="10k-50k">Entre 10.000€ y 50.000€</SelectItem>
                                        <SelectItem value="50k-100k">Entre 50.000€ y 100.000€</SelectItem>
                                        <SelectItem value="mas-100k">Más de 100.000€</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="situation"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Situación Actual</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona situación" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="insolvente">No puedo pagar nada</SelectItem>
                                        <SelectItem value="dificultad">Pago con dificultad</SelectItem>
                                        <SelectItem value="embargo">Tengo embargos</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Comentarios adicionales</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Cuéntanos brevemente tu caso..." className="resize-none" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="privacy"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>
                                    Acepto la <Link href="/privacidad" className="underline text-primary">política de privacidad</Link>
                                </FormLabel>
                                <FormDescription>
                                    Tus datos serán tratados confidencialmente solo para estudiar tu caso.
                                </FormDescription>
                                <FormMessage />
                            </div>
                        </FormItem>
                    )}
                />

                <Button type="submit" className="w-full text-lg h-12" disabled={isSubmitting}>
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Enviando...
                        </>
                    ) : (
                        "Solicitar Estudio Gratuito"
                    )}
                </Button>
            </form>
        </Form>
    );
}
