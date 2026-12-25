import { beforeEach } from 'vitest';
import { mockDeep, mockReset } from 'vitest-mock-extended';
import type { PrismaClient } from '../../../generated/prisma_client/client.js';

beforeEach(() => {
    mockReset(prisma)
});

const prisma = mockDeep<PrismaClient>();
export default prisma;