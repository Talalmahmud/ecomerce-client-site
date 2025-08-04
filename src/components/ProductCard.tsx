import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/types";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-4"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <p className="text-[16px] font-semibold mb-2 line-clamp-2">
          {product.title}
        </p>
        <p className="text-gray-800 text-[14px] font-bold mb-4">
          ${product.price.toFixed(2)}
        </p>
        <Link
          href={`/product/${product.id}`}
          className="block w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 text-center"
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
