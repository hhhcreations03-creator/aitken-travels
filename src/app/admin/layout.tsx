import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Admin | The Lavish Haven" },
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen admin-shell bg-white">{children}</div>;
}
