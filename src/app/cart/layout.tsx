import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart | E-commerce Showcase",
  description: "Review your cart items",
};

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}
