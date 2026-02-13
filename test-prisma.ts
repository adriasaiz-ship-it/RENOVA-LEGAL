import prisma from "./src/lib/prisma.ts";

async function test() {
    try {
        const lead = await prisma.lead.create({
            data: {
                name: "Test Inserción Directa",
                phone: "999999999",
                notes: "Prueba técnica de conexión",
                status: "NEW"
            }
        });
        console.log("Inserción exitosa:", lead.id);
        process.exit(0);
    } catch (err) {
        console.error("Fallo de inserción:", err);
        process.exit(1);
    }
}

test();
