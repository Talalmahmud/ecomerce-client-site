"use client";

import { addToCart } from "@/features/cart/cartSlice";
import { useDispatch } from "react-redux";
import { Product } from "@/types/types";
import { toast } from "react-toastify";

interface AddToCartButtonProps {
  product: Product;
}

const AddToCartButton = ({ product }: AddToCartButtonProps) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <button
      onClick={handleAddToCart}
      className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition duration-300"
    >
      Add to Cart
    </button>
  );
};

export default AddToCartButton;
