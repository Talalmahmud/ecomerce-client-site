import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | E-commerce Showcase",
  description: "Complete your purchase",
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}
