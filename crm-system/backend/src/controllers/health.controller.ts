import type { Request, Response } from "express";

export function getHealth(_req: Request, res: Response) {
    console.log("GET / recebido");
    res.json({ message: "Backend funcionando!" });
}
