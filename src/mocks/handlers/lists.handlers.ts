import { http, HttpResponse } from 'msw';
import type { ShoppingList, ListItem } from '@types/index';

const BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api';

const mockLists: ShoppingList[] = [
  {
    id: 'list-001',
    name: 'Despensa semanal',
    status: 'active',
    isTemplate: false,
    createdAt: '2026-03-10T10:00:00.000Z',
    updatedAt: '2026-03-10T10:00:00.000Z',
    userId: 'user-001',
  },
  {
    id: 'list-002',
    name: 'Cena del domingo',
    status: 'active',
    isTemplate: false,
    createdAt: '2026-03-08T08:00:00.000Z',
    updatedAt: '2026-03-09T12:00:00.000Z',
    userId: 'user-001',
  },
];

const mockItems: ListItem[] = [
  {
    id: 'item-001',
    listId: 'list-001',
    name: 'Leche',
    category: 'food',
    quantity: 2,
    unit: 'lt',
    estimatedPrice: 28,
    isChecked: false,
    recurrenceCount: 5,
    order: 0,
  },
  {
    id: 'item-002',
    listId: 'list-001',
    name: 'Pan integral',
    category: 'food',
    quantity: 1,
    unit: 'paq',
    estimatedPrice: 45,
    isChecked: true,
    recurrenceCount: 3,
    order: 1,
  },
];

export const listsHandlers = [
  http.get(`${BASE}/lists`, () => {
    return HttpResponse.json({ success: true, data: mockLists });
  }),

  http.get(`${BASE}/lists/:id`, ({ params }) => {
    const list = mockLists.find((l) => l.id === params.id);
    if (!list) {
      return HttpResponse.json(
        { success: false, error: 'Lista no encontrada' },
        { status: 404 }
      );
    }
    return HttpResponse.json({ success: true, data: list });
  }),

  http.post(`${BASE}/lists`, async ({ request }) => {
    const body = await request.json() as Partial<ShoppingList>;
    const newList: ShoppingList = {
      id: `list-${Date.now()}`,
      name: body.name ?? 'Nueva lista',
      status: 'active',
      isTemplate: body.isTemplate ?? false,
      estimatedDate: body.estimatedDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: 'user-001',
    };
    return HttpResponse.json({ success: true, data: newList }, { status: 201 });
  }),

  http.patch(`${BASE}/lists/:id/archive`, ({ params }) => {
    const list = mockLists.find((l) => l.id === params.id);
    if (!list) {
      return HttpResponse.json(
        { success: false, error: 'Lista no encontrada' },
        { status: 404 }
      );
    }
    return HttpResponse.json({ success: true, data: { ...list, status: 'archived' } });
  }),

  http.delete(`${BASE}/lists/:id`, () => {
    return HttpResponse.json({ success: true });
  }),

  http.get(`${BASE}/lists/:id/items`, ({ params }) => {
    const items = mockItems.filter((i) => i.listId === params.id);
    return HttpResponse.json({ success: true, data: items });
  }),
];
