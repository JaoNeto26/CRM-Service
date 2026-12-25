import type { Prisma } from '../generated/prisma_client/client.js';
import { prisma } from './config/database.js';

export const createUser = async (user: Prisma.UsuarioCreateInput) => {
    return await prisma.usuario.create({
        data: user,
    });
}

export const createAppointment = async (appointment: Prisma.AppointmentCreateInput) => {
    return await prisma.appointment.create({
        data: appointment,
    });
}