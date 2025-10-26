import { Link } from "react-router-dom";

export default function Product({ product }) {
  const { product_id, product_title, product_image, price, rating } = product;
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="bg-gray-200 p-8">
          <img src={product_image} className="h-[166px]" alt="book" />
        </figure>
        <div className="card-body">
          <Link to={`/product/${product_id}`}>
            <h2 className="card-title text-sm font-1">{product_title}</h2>
          </Link>
          <div className="mt-2 mb-2 font-1">Price: ${price}</div>
          <div className="border-t-2 border-dotted mt-2 mb-2"></div>
          <div className="card-actions justify-between">
            <div className="bg-green-200 px-4 py-1 rounded uppercase font-1">
              <Link to={`/product/${product_id}`}>
                <h2 className="card-title text-sm font-1"> More Details</h2>
              </Link>
            </div>
            <div className="">{rating}</div>
            <div className="rating">
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                aria-label="1 star"
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                aria-label="2 star"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                aria-label="3 star"
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                aria-label="4 star"
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                aria-label="5 star"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
