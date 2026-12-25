import type { Request, Response } from "express";
import {
    findBusinessHours,
    findCompanies,
    findCustomers,
    findFinancialTransactions,
    findPayments,
    findSubscriptionPlans,
    findSubscriptions,
    findUsers,
} from "../services/resources.service.js";

export async function getCompanies(_req: Request, res: Response) {
    try {
        const companies = await findCompanies();
        res.json(companies);
    } catch (error) {
        console.error("Error fetching companies:", error);
        res.status(500).json({ error: "An error occurred while fetching companies." });
    }
}

export async function getCustomers(_req: Request, res: Response) {
    try {
        const customers = await findCustomers();
        res.json(customers);
    } catch (error) {
        console.error("Error fetching customers:", error);
        res.status(500).json({ error: "An error occurred while fetching customers." });
    }
}

export async function getBusinessHours(_req: Request, res: Response) {
    try {
        const businessHours = await findBusinessHours();
        res.json(businessHours);
    } catch (error) {
        console.error("Error fetching business hours:", error);
        res.status(500).json({ error: "An error occurred while fetching business hours." });
    }
}

export async function getPayments(_req: Request, res: Response) {
    try {
        const payments = await findPayments();
        res.json(payments);
    } catch (error) {
        console.error("Error fetching payments:", error);
        res.status(500).json({ error: "An error occurred while fetching payments." });
    }
}

export async function getFinancialTransactions(_req: Request, res: Response) {
    try {
        const transactions = await findFinancialTransactions();
        res.json(transactions);
    } catch (error) {
        console.error("Error fetching financial transactions:", error);
        res.status(500).json({ error: "An error occurred while fetching financial transactions." });
    }
}

export async function getSubscriptionPlans(_req: Request, res: Response) {
    try {
        const plans = await findSubscriptionPlans();
        res.json(plans);
    } catch (error) {
        console.error("Error fetching subscription plans:", error);
        res.status(500).json({ error: "An error occurred while fetching subscription plans." });
    }
}

export async function getSubscriptions(_req: Request, res: Response) {
    try {
        const subscriptions = await findSubscriptions();
        res.json(subscriptions);
    } catch (error) {
        console.error("Error fetching subscriptions:", error);
        res.status(500).json({ error: "An error occurred while fetching subscriptions." });
    }
}

export async function getUsers(_req: Request, res: Response) {
    try {
        const users = await findUsers();
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "An error occurred while fetching users." });
    }
}
