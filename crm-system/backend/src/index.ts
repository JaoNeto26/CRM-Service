import { PrismaPg } from "@prisma/adapter-pg";
import cors from "cors";
import express, { type request, type response } from "express";
import { PrismaClient } from "../generated/prisma_client";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const app = express();
const prisma = new PrismaClient({
    adapter,
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    console.log("GET / recebido");
    res.json({ message: "Backend funcionando!" });
});

app.get("/appointments", async (req, res) => {
    try {
        const appointments = await prisma.appointment.findMany({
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

        res.json(appointments);
    } catch (error) {
        console.error("Error fetching appointments:", error);
        res.status(500).json({
            error: "An error occurred while fetching appointments.",
        });
    }
});

app.get("/service", async (req, res) => {
    try {
        const services = await prisma.service.findMany();
        res.json(services);
    } catch (error) {
        console.error("Error fetching services:", error);
        res.status(500).json({ error: "An error occurred while fetching services." });
    }
});

app.post("/service", async (req, res) =>{
    try {
        const { name, price, duration, active } = req.body;
        // Atalho temporário (sem login): busca uma empresa já cadastrada no banco
        const company = await prisma.company.findFirst();
        if (!company) {
            return res.status(400).json({ error: "Nenhuma empresa cadastrada no banco." });
        }
        const newService = await prisma.service.create({ data: { name, price, duration: Number(duration), active: Boolean(active), companyId: company.id }});
        res.status(201).json(newService);
    } catch (error) {
            console.error("Erro ao criar serviço:", error);
            return res.status(500).json({ error: "Erro ao criar serviço." });
    }
})

app.put("/service/:id", async (req, res) =>{
    try {
        const { id } = req.params
        const { name, price, duration, active } = req.body

        const company = await prisma.company.findFirst();
        if (!company) {
            return res.status(400).json({ error: "Nenhuma empresa cadastrada no banco." });
        }

        const existingService = await prisma.service.findUnique({where: { id }});
        if (!existingService) {
            return res.status(404).json({ error: "Serviço não encontrado." });
        }

        const updateService = await prisma.service.update({ where: { id }, data: { name, price, duration: Number(duration), active: Boolean(active) }});
        res.status(201).json(updateService);
        
    } catch (error) {
        console.error("Erro ao atualizar serviço:", error);
    }
})

app.delete("/service/:id", async (req, res) =>{
    try {
        const { id } = req.params;

        const existingService = await prisma.service.findUnique({where: { id }});

        if (!existingService) {
                return res.status(404).json({ error: "Serviço não encontrado." });
            }

        await prisma.service.delete({where: { id }});

        return res.status(204).send();
    } catch (error) {
            console.error("Erro ao deletar serviço:", error);
            return res.status(500).json({ error: "Erro ao deletar serviço." });
    }
})

app.get("/companies", async (req, res) => {
    try {
        const companies = await prisma.company.findMany();
        res.json(companies);
    } catch (error) {
        console.error("Error fetching companies:", error);
        res.status(500).json({ error: "An error occurred while fetching companies." });
    }
});

app.get("/customers", async (req, res) => {
    try {
        const customers = await prisma.customer.findMany();
        res.json(customers);
    } catch (error) {
        console.error("Error fetching customers:", error);
        res.status(500).json({ error: "An error occurred while fetching customers." });
    }
});

app.get("/business-hours", async (req, res) => {
    try {
        const businessHours = await prisma.businessHour.findMany();
        res.json(businessHours);
    } catch (error) {
        console.error("Error fetching business hours:", error);
        res.status(500).json({ error: "An error occurred while fetching business hours." });
    }
});

app.get("/payments", async (req, res) => {
    try {
        const payments = await prisma.payment.findMany();
        res.json(payments);
    } catch (error) {
        console.error("Error fetching payments:", error);
        res.status(500).json({ error: "An error occurred while fetching payments." });
    }
});

app.get("/financial-transactions", async (req, res) => {
    try {
        const transactions = await prisma.financialTransaction.findMany();
        res.json(transactions);
    } catch (error) {
        console.error("Error fetching financial transactions:", error);
        res.status(500).json({ error: "An error occurred while fetching financial transactions." });
    }
});

app.get("/subscription-plans", async (req, res) => {
    try {
        const plans = await prisma.subscriptionPlan.findMany();
        res.json(plans);
    } catch (error) {
        console.error("Error fetching subscription plans:", error);
        res.status(500).json({ error: "An error occurred while fetching subscription plans." });
    }
});

app.get("/subscriptions", async (req, res) => {
    try {
        const subscriptions = await prisma.subscription.findMany();
        res.json(subscriptions);
    } catch (error) {
        console.error("Error fetching subscriptions:", error);
        res.status(500).json({ error: "An error occurred while fetching subscriptions." });
    }
});

app.get("/users", async (req, res) => {
    try {
        const users = await prisma.usuario.findMany();
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "An error occurred while fetching users." });
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
