import { createServerFn } from '@tanstack/react-start';

export const listOrders = createServerFn({ method: 'GET' }).handler(() => []);
