import { http, HttpResponse } from 'msw';

const BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api';

const mockUser = {
  id: 'user-001',
  name: 'David Corona',
  email: 'david@example.com',
  isEmailVerified: true,
  authProvider: 'email',
  photo: null,
  currency: 'MXN',
  country: 'MX',
  createdAt: '2026-01-01T00:00:00.000Z',
};

export const authHandlers = [
  http.post(`${BASE}/auth/login`, async ({ request }) => {
    const body = await request.json() as { email: string; password: string };

    if (body.email === 'david@example.com' && body.password === 'Password1!') {
      return HttpResponse.json({
        success: true,
        data: { user: mockUser, token: 'mock-jwt-token-dev' },
      });
    }

    return HttpResponse.json(
      { success: false, error: 'Credenciales incorrectas' },
      { status: 401 }
    );
  }),

  http.post(`${BASE}/auth/register`, async ({ request }) => {
    const body = await request.json() as { name: string; email: string; password: string };

    if (body.email === 'existing@example.com') {
      return HttpResponse.json(
        { success: false, error: 'Ya existe una cuenta con ese correo. Intenta iniciar sesión.' },
        { status: 409 }
      );
    }

    return HttpResponse.json(
      { success: true, data: { message: 'Correo de verificación enviado.' } },
      { status: 201 }
    );
  }),

  http.post(`${BASE}/auth/logout`, () => {
    return HttpResponse.json({ success: true });
  }),

  http.post(`${BASE}/auth/forgot-password`, () => {
    return HttpResponse.json({
      success: true,
      data: { message: 'Si ese correo existe, recibirás un enlace de recuperación.' },
    });
  }),
];
