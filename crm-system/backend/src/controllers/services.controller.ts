import type { Request, Response } from "express";
import {
    createService as createServiceRecord,
    deleteService as deleteServiceRecord,
    findServices,
    updateService as updateServiceRecord,
} from "../services/services.service.js";

export async function getServices(_req: Request, res: Response) {
    try {
        const services = await findServices();
        res.json(services);
    } catch (error) {
        console.error("Error fetching services:", error);
        res.status(500).json({ error: "An error occurred while fetching services." });
    }
}

export async function createService(req: Request, res: Response) {
    try {
        const result = await createServiceRecord(req.body);
        if (result.kind === "company-not-found") {
            return res.status(400).json({ error: "Nenhuma empresa cadastrada no banco." });
        }

        res.status(201).json(result.service);
    } catch (error) {
        console.error("Erro ao criar serviço:", error);
        return res.status(500).json({ error: "Erro ao criar serviço." });
    }
}

export async function updateService(req: Request<{id: string}>, res: Response) {
    try {
        const result = await updateServiceRecord(req.params.id, req.body);
        if (result.kind === "company-not-found") {
            return res.status(400).json({ error: "Nenhuma empresa cadastrada no banco." });
        }
        if (result.kind === "service-not-found") {
            return res.status(404).json({ error: "Serviço não encontrado." });
        }

        res.status(201).json(result.service);
    } catch (error) {
        console.error("Erro ao atualizar serviço:", error);
    }
}

export async function deleteService(req: Request<{id: string}>, res: Response) {
    try {
        const result = await deleteServiceRecord(req.params.id);
        if (result.kind === "service-not-found") {
            return res.status(404).json({ error: "Serviço não encontrado." });
        }

        return res.status(204).send();
    } catch (error) {
        console.error("Erro ao deletar serviço:", error);
        return res.status(500).json({ error: "Erro ao deletar serviço." });
    }
}
