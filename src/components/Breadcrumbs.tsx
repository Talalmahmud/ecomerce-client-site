"use client";

import Link from "next/link";

export default function Breadcrumbs({
  pathname,
  className = "",
}: {
  pathname: string;
  className?: string;
}) {
  const paths = pathname.split("/").filter(Boolean);

  return (
    <nav className={`text-sm ${className}`}>
      <ol className="flex items-center space-x-2">
        <li>
          <Link href="/" className="text-blue-600 hover:underline">
            Home
          </Link>
        </li>
        {paths.map((path, i) => (
          <li key={path} className="flex items-center">
            <span className="mx-2">/</span>
            {i === paths.length - 1 ? (
              <span className="text-gray-500 capitalize">{path}</span>
            ) : (
              <Link
                href={`/${paths.slice(0, i + 1).join("/")}`}
                className="text-blue-600 hover:underline capitalize"
              >
                {path}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
