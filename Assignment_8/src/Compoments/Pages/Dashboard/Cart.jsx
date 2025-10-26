import { useEffect, useState } from "react";
import {
  getProductList,
  removeAllItemsFromCart,
} from "../../Utilities/LocalStorage";
import CartWishlayout from "./CartWishLayout";

export default function Cart() {
  //   const [items, setItems] = useState([]);
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);
  //   console.log(data);

  useEffect(() => {
    fetch("./Data.json")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  const storedCartItems = getProductList();
  const matchReadList = data.filter((item) =>
    storedCartItems.includes(item.product_id)
  );

  const totalPrice = Math.round(
    matchReadList.reduce((total, item) => {
      const totalP = total + item.price || 0;
      return totalP;
    }, 0)
  );

  console.log("cartItems", totalPrice);
  const handleRemovedList = () => {
    removeAllItemsFromCart();
  };

  return (
    <div className="w-7xl m-auto mt-18">
      <div className="flex justify-between">
        <h1 className="text-4xl font-1 font-bold">Cart</h1>
        <div className="flex gap-3 items-center justify-center">
          <p className="text-xl font-1 font-bold border-2 rounded py-2 px-4">
            Total Price : $ {totalPrice}
          </p>
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn m-1 bg-purple-600 rounded-full text-white px-8 py-2"
            >
              Sort By :
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Item 2</a>
              </li>
            </ul>
          </div>
          <button
            onClick={handleRemovedList}
            className="bg-purple-600 rounded-full border-sky-100 text-white px-8 py-2"
          >
            Purchase
          </button>
        </div>
      </div>
      <div className="mt-18">
        {matchReadList.length > 0 ? (
          matchReadList.map((item, index) => (
            <CartWishlayout
              key={index}
              product={item}
              isCart={true}
            ></CartWishlayout>
          ))
        ) : (
          <p className="text-center text-2xl font-bold mt-10">
            Your cart is empty!
          </p>
        )}
      </div>
      <button
        onClick={() => {
          setCount((pre) => pre + 1);
          setCount((pre) => pre + 1);
          setCount((pre) => pre + 1);
        }}
      >
        {count}
      </button>
    </div>
  );
}
