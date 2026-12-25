import { prisma } from "../config/database.js";

type ServiceInput = {
    name: string;
    price: number;
    duration: number | string;
    active: boolean;
};

export function findServices() {
    return prisma.service.findMany();
}

export async function createService(input: ServiceInput) {
    const company = await prisma.company.findFirst();
    if (!company) {
        return { kind: "company-not-found" as const };
    }

    const service = await prisma.service.create({
        data: {
            name: input.name,
            price: input.price,
            duration: Number(input.duration),
            active: Boolean(input.active),
            companyId: company.id,
        },
    });

    return { kind: "success" as const, service };
}

export async function updateService(id: string, input: Partial<ServiceInput>) {
    const company = await prisma.company.findFirst();
    if (!company) {
        return { kind: "company-not-found" as const };
    }

    const existingService = await prisma.service.findUnique({ where: { id } });
    if (!existingService) {
        return { kind: "service-not-found" as const };
    }

    const service = await prisma.service.update({
        where: { id },
        data: {
            name: input.name,
            price: input.price,
            duration: Number(input.duration),
            active: Boolean(input.active),
        },
    });

    return { kind: "success" as const, service };
}

export async function deleteService(id: string) {
    const existingService = await prisma.service.findUnique({ where: { id } });
    if (!existingService) {
        return { kind: "service-not-found" as const };
    }

    await prisma.service.delete({ where: { id } });
    return { kind: "success" as const };
}
