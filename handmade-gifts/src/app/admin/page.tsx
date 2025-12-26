import Link from 'next/link';

const AdminPage = () => {
  return (
    <div className="container mx-auto py-16">
      <h1 className="text-3xl font-bold text-center mb-8">Admin Dashboard</h1>
      <div className="flex justify-center gap-8">
        <Link href="/admin/products">
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:bg-gray-100 cursor-pointer">
            <h2 className="text-xl font-bold">Manage Products</h2>
          </div>
        </Link>
        <Link href="/admin/orders">
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:bg-gray-100 cursor-pointer">
            <h2 className="text-xl font-bold">View Orders</h2>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default AdminPage;
