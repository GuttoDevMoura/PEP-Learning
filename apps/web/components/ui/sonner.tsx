'use client';

import { Toaster as SonnerToaster, toast } from "sonner";

export { toast };

export function Toaster(props: React.ComponentProps<typeof SonnerToaster>) {
  return <SonnerToaster theme="system" {...props} />;
}
