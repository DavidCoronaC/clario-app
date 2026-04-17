import { http, HttpResponse } from 'msw';
import type { Budget } from '@types/index';

const BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api';

const mockBudget: Budget = {
  id: 'budget-001',
  month: '2026-03',
  globalAmount: 15000,
  categoryLimits: {
    food:          4000,
    restaurant:    2000,
    entertainment: 1500,
    transport:     1000,
  },
  userId: 'user-001',
};

export const budgetsHandlers = [
  http.get(`${BASE}/budgets/current`, () => {
    return HttpResponse.json({ success: true, data: mockBudget });
  }),

  http.get(`${BASE}/budgets/:month`, ({ params }) => {
    if (params.month === mockBudget.month) {
      return HttpResponse.json({ success: true, data: mockBudget });
    }
    return HttpResponse.json(
      { success: false, error: 'Presupuesto no encontrado para ese mes' },
      { status: 404 }
    );
  }),

  http.post(`${BASE}/budgets`, async ({ request }) => {
    const body = await request.json() as Partial<Budget>;
    const newBudget: Budget = {
      id: `budget-${Date.now()}`,
      month: body.month ?? '2026-03',
      globalAmount: body.globalAmount ?? 0,
      categoryLimits: body.categoryLimits ?? {},
      userId: 'user-001',
    };
    return HttpResponse.json({ success: true, data: newBudget }, { status: 201 });
  }),

  http.put(`${BASE}/budgets/:id`, async ({ request }) => {
    const body = await request.json() as Partial<Budget>;
    return HttpResponse.json({
      success: true,
      data: { ...mockBudget, ...body },
    });
  }),

  http.delete(`${BASE}/budgets/:id`, () => {
    return HttpResponse.json({ success: true });
  }),
];
