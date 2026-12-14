declare module '@tanstack/react-router' {
  interface Register {
    router: string;
  }
}

export const getRouter = () => 'router';
