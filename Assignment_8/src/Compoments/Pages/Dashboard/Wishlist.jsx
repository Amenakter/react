import { useEffect, useState } from "react";
import { getWishlist } from "../../Utilities/LocalStorage";
import CartWishlayout from "./CartWishLayout";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetch("./Data.json")
      .then((res) => res.json())
      .then((data) => setWishlist(data));
  }, []);

  const storedWishlistItems = getWishlist();
  const matchWishlistItems = wishlist.filter((item) =>
    storedWishlistItems.includes(item.product_id)
  );

  return (
    <div className="w-7xl m-auto mt-18">
      <h1 className="text-4xl font-1 font-bold">Wishlist</h1>
      <div className="w-7xl m-auto mt-18">
        {matchWishlistItems.map((item, index) => (
          <CartWishlayout product={item} key={index} />
        ))}
      </div>
    </div>
  );
}
