import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders | E-commerce Showcase",
  description: "View your order history",
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}
