import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@prisma/client';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <Link href={`/products/${product.id}`}>
        <div>
          <Image
            src={product.images[0] || '/placeholder.svg'}
            alt={product.name}
            width={300}
            height={300}
            className="mx-auto"
          />
          <h3 className="text-xl font-bold mt-4">{product.name}</h3>
          <p className="text-gray-700 mt-2">{product.description}</p>
          <p className="text-lg font-semibold mt-4">₹{product.price}</p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
