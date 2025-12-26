import Image from 'next/image';

export default function Home() {
  return (
    <div>
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Handmade Gifts</h1>
          <p className="text-lg text-gray-700">
            Discover unique, handcrafted gifts for every occasion.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Featured Product 1 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <Image
                src="/placeholder.svg"
                alt="Rose Flower"
                width={300}
                height={300}
                className="mx-auto"
              />
              <h3 className="text-xl font-bold mt-4">Crochet Rose Flower</h3>
              <p className="text-gray-700 mt-2">
                A timeless handmade forever flower, delicately crocheted with love.
              </p>
              <p className="text-lg font-semibold mt-4">₹199</p>
            </div>

            {/* Featured Product 2 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <Image
                src="/placeholder.svg"
                alt="Sunflower"
                width={300}
                height={300}
                className="mx-auto"
              />
              <h3 className="text-xl font-bold mt-4">Crochet Sunflower</h3>
              <p className="text-gray-700 mt-2">
                Bring sunshine into your day with our handcrafted crochet sunflower.
              </p>
              <p className="text-lg font-semibold mt-4">₹250</p>
            </div>

            {/* Featured Product 3 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <Image
                src="/placeholder.svg"
                alt="Tulip Flower"
                width={300}
                height={300}
                className="mx-auto"
              />
              <h3 className="text-xl font-bold mt-4">Crochet Tulip Flower</h3>
              <p className="text-gray-700 mt-2">
                Elegant handmade forever tulip crochet, available in multiple colors.
              </p>
              <p className="text-lg font-semibold mt-4">₹199</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
