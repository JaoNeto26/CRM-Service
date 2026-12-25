import { prisma } from "../config/database.js";

export function findCompanies() {
    return prisma.company.findMany();
}

export function findCustomers() {
    return prisma.customer.findMany();
}

export function findBusinessHours() {
    return prisma.businessHour.findMany();
}

export function findPayments() {
    return prisma.payment.findMany();
}

export function findFinancialTransactions() {
    return prisma.financialTransaction.findMany();
}

export function findSubscriptionPlans() {
    return prisma.subscriptionPlan.findMany();
}

export function findSubscriptions() {
    return prisma.subscription.findMany();
}

export function findUsers() {
    return prisma.usuario.findMany();
}
