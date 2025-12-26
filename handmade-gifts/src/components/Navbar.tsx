import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <div>
            <Link href="/" className="text-2xl font-bold text-gray-800">
              Handmade Gifts
            </Link>
          </div>
          <div className="flex items-center">
            <Link href="/products" className="text-gray-800 mx-4">
              Products
            </Link>
            <Link href="/cart" className="text-gray-800 mx-4">
              Cart
            </Link>
            <Link href="/auth/signin" className="text-gray-800 mx-4">
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
