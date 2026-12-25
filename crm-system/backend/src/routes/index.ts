import { Router } from "express";
import { getAppointments } from "../controllers/appointments.controller.js";
import { getHealth } from "../controllers/health.controller.js";
import {
    getBusinessHours,
    getCompanies,
    getCustomers,
    getFinancialTransactions,
    getPayments,
    getSubscriptionPlans,
    getSubscriptions,
    getUsers,
} from "../controllers/resources.controller.js";
import {
    createService,
    deleteService,
    getServices,
    updateService,
} from "../controllers/services.controller.js";

const router = Router();

router.get("/", getHealth);
router.get("/appointments", getAppointments);
router.get("/service", getServices);
router.post("/service", createService);
router.put("/service/:id", updateService);
router.delete("/service/:id", deleteService);
router.get("/companies", getCompanies);
router.get("/customers", getCustomers);
router.get("/business-hours", getBusinessHours);
router.get("/payments", getPayments);
router.get("/financial-transactions", getFinancialTransactions);
router.get("/subscription-plans", getSubscriptionPlans);
router.get("/subscriptions", getSubscriptions);
router.get("/users", getUsers);

export default router;
