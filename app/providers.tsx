"use client";

import { MantineProvider, createTheme } from '@mantine/core';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MantineProvider theme={createTheme({})}>
      {children}
    </MantineProvider>
  );
}