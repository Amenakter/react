import { useLoaderData, useParams } from "react-router-dom";
import { saveProductList, saveWishlist } from "../../Utilities/LocalStorage";
import { useContext } from "react";
import { counterContext } from "../../Context/Context";

export default function ProductDetails({ params }) {
  const { id } = useParams(params);
  console.log(typeof id);
  const { increment } = useContext(counterContext);

  const data = useLoaderData();
  const product = data.find((product) => product.product_id === id);
  console.log(product);

  const {
    product_id,
    product_title,
    product_image,
    price,
    rating,
    Specification,
    availability,
    description,
  } = product;

  const handleAddToCartList = (id) => {
    // const cartList = JSON.parse(localStorage.getItem("product-list")) || [];
    // if (!cartList.includes(id)) {
    //   cartList.push(id);
    //   localStorage.setItem("product-list", JSON.stringify(cartList));
    //   alert("Product added to cart successfully!");
    // } else {
    //   alert("Product is already in the cart.");
    // }
    increment();
    saveProductList(id);
  };

  const handleWishList = (id) => {
    saveWishlist(id);
  };
  return (
    <>
      <div className="hero bg-purple-600 lg:min-h-[400px] min-h-[400px] flex justify-center items-start">
        <div className="hero-content text-center">
          <div className="lg:px-18">
            <h1 className="lg:text-4xl text-2xl mt-14 lg:leading-10 font-bold text-white">
              Product Details
            </h1>
            <p className="py-6 lg:px-45 text-white">
              Explore the latest gadgets that will take your experience to the
              next level. From smart devices to the coolest accessories, we have
              it all!
            </p>
            {/* <NavLink to="/dashboard">
              <button className="btn btn-primary bg-white rounded-full border-0 text-black">
                Shop Now
              </button>
            </NavLink> */}
          </div>
        </div>
      </div>
      <div className="flex bg-white shadow flex-row items-center mb-20 w-6xl m-auto lg:mt-[-150px] mt-[-70px] rounded-2xl">
        <div className="w-1/2 p-18 ">
          <figure className="">
            <img
              src={product_image}
              alt="Movie"
              className=" w-[425px] h=[574px] "
            />
          </figure>
        </div>
        <div className="card-body w-1/2">
          <h2 className="card-title">{product_title}</h2>
          <p>{price}</p>
          <p
            className={`mt-1 font-medium ${
              availability
                ? "btn bg-green-200 text-green-600"
                : "text-white btn bg-red-500"
            }`}
          >
            {availability ? "In Stock" : "Out of Stock"}
          </p>
          <div className="flex flex-col">
            <p>{description}</p>
            <div className="divider"></div>
            <ul>
              <p className="text-md font-1 font-bold mb-3">Specification</p>
              {Specification.map((spec, index) => (
                <li key={index}>
                  {index + 1} . {spec}
                </li>
              ))}
            </ul>
            <p className="text-md font-1 font-bold mt-6">Rating: {rating}</p>
            <div className="flex gap-5 items-center mt-8">
              <button
                onClick={() => handleAddToCartList(product_id)}
                className="btn bg-white text-black border-black"
              >
                Add to Card
              </button>
              <button
                onClick={() => handleWishList(product_id)}
                className="btn bg-sky-500 text-white"
              >
                Wishlist
              </button>
            </div>
            <div className="divider"></div>
          </div>
        </div>
      </div>
    </>
  );
}
