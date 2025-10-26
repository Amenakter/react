import { useEffect, useState } from "react";
import Product from "./Product";

export default function Products() {
  const categories = [
    <li className="shadow border-gray-200 rounded-full bg-white p-2">
      <a>All Products</a>
    </li>,
    <li className="shadow border-gray-200 rounded-full bg-white p-2">
      <a>Laptop</a>
    </li>,
    <li className="shadow border-gray-200 rounded-full bg-white p-2">
      <a>Phones</a>
    </li>,
    <li className="shadow border-gray-200 rounded-full bg-white p-2">
      <a>Accessories</a>
    </li>,
    <li className="shadow border-gray-200 rounded-full bg-white p-2">
      <a>Smart Watches</a>
    </li>,
    <li className="shadow border-gray-200 rounded-full bg-white p-2">
      <a>MacBook</a>
    </li>,
  ];
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("./Data.json")
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, []);
  return (
    <div className="drawer drawer-open w-6xl m-auto mt-18">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-wrap gap-3 items-center justify-start">
        {/* Page content here */}
        {product.map((product) => (
          <Product product={product} key={product.id}></Product>
        ))}
      </div>
      <div className="drawer-side">
        <ul className=" bg-purple-200 min-h-[250px] w-80 p-8 flex flex-col gap-5 ">
          {/* Sidebar content here */}
          {categories}
        </ul>
      </div>
    </div>
  );
}
