import { useState } from "react";
import Cart from "./Cart";
import Wishlist from "./Wishlist";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("cart");

  return (
    <>
      <div className="hero bg-purple-600 lg:min-h-[400px] min-h-[400px] flex justify-center items-start">
        <div className="hero-content text-center">
          <div className="lg:px-18">
            <h1 className="lg:text-4xl text-2xl mt-14 lg:leading-10 font-bold text-white">
              Dashboard
            </h1>
            <p className="py-6 lg:px-45 text-white">
              Explore the latest gadgets that will take your experience to the
              next level. From smart devices to the coolest accessories, we have
              it all!
            </p>
            <div>
              <button
                onClick={() => setActiveTab("cart")}
                className={`btn w-1/5 m-auto btn-primary  ${
                  activeTab === "cart"
                    ? "bg-white rounded-full border-0 text-black ml-3"
                    : "bg-purple-600 rounded-full border-sky-100 text-white ml-3"
                }`}
              >
                Cart
              </button>
              <button
                onClick={() => setActiveTab("wishlist")}
                className={`btn w-1/5 m-auto btn-primary  ${
                  activeTab === "wishlist"
                    ? "bg-white rounded-full border-0 text-black ml-3"
                    : "bg-purple-600 rounded-full border-sky-100 text-white ml-3"
                }`}
              >
                Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
      <div>
        {activeTab === "cart" && <Cart></Cart>}
        {activeTab === "wishlist" && <Wishlist></Wishlist>}
      </div>
    </>
  );
}
