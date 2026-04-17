import { http, HttpResponse } from 'msw';
import type { Expense } from '@types/index';

const BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api';

const mockExpenses: Expense[] = [
  {
    id: 'exp-001',
    amount: 850,
    category: 'food',
    date: '2026-03-10',
    description: 'Despensa semanal Walmart',
    placeId: 'place-001',
    paymentMethod: 'debit',
    userId: 'user-001',
    createdAt: '2026-03-10T14:00:00.000Z',
  },
  {
    id: 'exp-002',
    amount: 320,
    category: 'restaurant',
    date: '2026-03-09',
    description: 'Cena familiar',
    paymentMethod: 'credit',
    userId: 'user-001',
    createdAt: '2026-03-09T21:00:00.000Z',
  },
  {
    id: 'exp-003',
    amount: 600,
    category: 'transport',
    date: '2026-03-08',
    description: 'Gasolina',
    placeId: 'place-002',
    paymentMethod: 'cash',
    userId: 'user-001',
    createdAt: '2026-03-08T09:00:00.000Z',
  },
];

export const expensesHandlers = [
  http.get(`${BASE}/expenses`, () => {
    return HttpResponse.json({ success: true, data: mockExpenses });
  }),

  http.get(`${BASE}/expenses/:id`, ({ params }) => {
    const expense = mockExpenses.find((e) => e.id === params.id);
    if (!expense) {
      return HttpResponse.json(
        { success: false, error: 'Gasto no encontrado' },
        { status: 404 }
      );
    }
    return HttpResponse.json({ success: true, data: expense });
  }),

  http.post(`${BASE}/expenses`, async ({ request }) => {
    const body = await request.json() as Partial<Expense>;
    const newExpense: Expense = {
      id: `exp-${Date.now()}`,
      amount: body.amount ?? 0,
      category: body.category ?? 'other',
      date: body.date ?? new Date().toISOString().split('T')[0],
      description: body.description,
      placeId: body.placeId,
      paymentMethod: body.paymentMethod,
      listId: body.listId,
      userId: 'user-001',
      createdAt: new Date().toISOString(),
    };
    return HttpResponse.json({ success: true, data: newExpense }, { status: 201 });
  }),

  http.delete(`${BASE}/expenses/:id`, () => {
    return HttpResponse.json({ success: true });
  }),
];
