import { server } from './server';

// Levanta el servidor MSW antes de todos los tests
beforeAll(() => server.listen({ onUnhandledRequest: 'warn' }));

// Resetea handlers modificados por tests individuales
afterEach(() => server.resetHandlers());

// Cierra el servidor al finalizar todos los tests
afterAll(() => server.close());
