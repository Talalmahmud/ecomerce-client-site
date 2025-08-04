"use client";

import { usePathname } from "next/navigation";
import Breadcrumbs from "./Breadcrumbs";

export default function ProductLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="product-detail-layout">
      <Breadcrumbs pathname={pathname} className="mb-6" />

      <div className="product-content-area">{children}</div>

      {/* Sticky add-to-cart for mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg">
        {/* Mobile CTA would go here */}
      </div>
    </div>
  );
}
