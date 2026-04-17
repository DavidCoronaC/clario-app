import { setupServer } from 'msw/node';
import { authHandlers }     from './handlers/auth.handlers';
import { listsHandlers }    from './handlers/lists.handlers';
import { expensesHandlers } from './handlers/expenses.handlers';
import { budgetsHandlers }  from './handlers/budgets.handlers';

export const server = setupServer(
  ...authHandlers,
  ...listsHandlers,
  ...expensesHandlers,
  ...budgetsHandlers
);
