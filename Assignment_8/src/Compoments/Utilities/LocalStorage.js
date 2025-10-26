// LocalStorage.js

// Save product list to localStorage
export function saveProductList(id) {
  const cartList = getProductList();
  // Check if the product is already in the cart
  if (!cartList.includes(id)) {
    cartList.push(id);
    localStorage.setItem("product-list", JSON.stringify(cartList));
    alert("Product added to cart successfully!");
  } else {
    alert("Product is already in the cart.");
  }
}

// Get product list from localStorage
export function getProductList() {
  const cartList = localStorage.getItem("product-list");
  return cartList ? JSON.parse(cartList) : [];
}

export function saveWishlist(id) {
  const wishlist = getWishlist();
  // Check if the product is already in the wishlist
  if (!wishlist.includes(id)) {
    wishlist.push(id);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("Product added to wishlist successfully!");
  } else {
    alert("Product is already in the wishlist.");
  }
}

export function getWishlist() {
  const wishlist = localStorage.getItem("wishlist");
  return wishlist ? JSON.parse(wishlist) : [];
}

export function removeAllItemsFromCart() {
  localStorage.removeItem("product-list");
  alert("All items removed from cart successfully!");
}
