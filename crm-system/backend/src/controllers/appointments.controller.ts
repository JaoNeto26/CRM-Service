import type { Request, Response } from "express";
import { findAppointments } from "../services/appointments.service.js";

export async function getAppointments(_req: Request, res: Response) {
    try {
        const appointments = await findAppointments();
        res.json(appointments);
    } catch (error) {
        console.error("Error fetching appointments:", error);
        res.status(500).json({
            error: "An error occurred while fetching appointments.",
        });
    }
}
