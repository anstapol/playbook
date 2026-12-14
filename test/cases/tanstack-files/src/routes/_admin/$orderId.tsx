import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_admin/$orderId')({
  loader: () => ({ title: 'Order' }),
  head: ({ loaderData }) => ({ meta: [{ title: loaderData?.title }] }),
  component: () => null
});
