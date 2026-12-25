import { prisma } from "../config/database.js";

export function findAppointments() {
    return prisma.appointment.findMany({
        include: {
            customer: {
                select: {
                    name: true,
                },
            },
            services: {
                include: {
                    service: {
                        select: {
                            name: true,
                        },
                    },
                },
            },
        },
    });
}
