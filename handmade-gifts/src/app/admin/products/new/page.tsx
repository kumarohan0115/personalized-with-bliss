import ProductForm from '@/components/ProductForm';

const NewProductPage = () => {
  return (
    <div className="container mx-auto py-16">
      <h1 className="text-3xl font-bold mb-8">Add New Product</h1>
      <ProductForm />
    </div>
  );
};

export default NewProductPage;
