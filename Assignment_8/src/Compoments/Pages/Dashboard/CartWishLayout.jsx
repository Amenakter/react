export default function CartWishlayout({ product }) {
  const { product_title, product_image, price, rating, description } = product;

  return (
    <div className="flex justify-between items-center p-4 border-b-gray-400 border-b-1">
      <div className="w-1/4">
        <img src={product_image} className="h-[300px]" alt="product-image" />
      </div>
      <div className="w-3/4 flex flex-col gap-2 justify-between">
        <h2 className="text-2xl font-bold font-1">{product_title}</h2>
        <p className="text-sm font-1">{description}</p>
        <p className="text-sm font-1">Price: ${price}</p>
        <p className="text-sm font-1">Rating: ${rating}</p>
      </div>
      <div className="flex flex-col items-center w-40">
        <button>Removed Product</button>
      </div>
    </div>
  );
}
