import { useContext } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { counterContext } from "../Context/Context";
// import { getProductList } from "../Utilities/LocalStorage";

export default function Header() {
  const location = useLocation();
  // const [cartItemCount, setcartItemCount] = useState(
  //   JSON.parse(localStorage.getItem("product-list"))?.length || 0
  // );

  const { count } = useContext(counterContext);

  // const cartItemCount =
  //   JSON.parse(localStorage.getItem("product-list"))?.length || 0;

  const isHome = location.pathname === "/";
  const navLink = [
    <li>
      <NavLink to="/"> Home</NavLink>
    </li>,
    <li>
      <NavLink to="/statistics"> Statistics</NavLink>
    </li>,
    <li>
      <NavLink to="/dashboard"> Dashboard</NavLink>
    </li>,
  ];
  return (
    <div
      className={`navbar ${
        isHome
          ? "bg-purple-600 shadow-sm lg:px-28"
          : "bg-base-100 shadow-sm lg:px-28"
      }`}
    >
      <div className="flex-1">
        <NavLink
          to="/"
          className={`${
            isHome
              ? "text-white font-extrabold sm:text-xs  lg:text-xl font-1"
              : "text-black font-extrabold sm:text-xs  lg:text-xl font-1"
          }`}
        >
          Gadget Heaven
        </NavLink>
      </div>
      <div className="lg:flex-1">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`${
                  isHome ? "text-white h-6 w-6" : "text-black h-6 w-6"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu font-1 menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navLink}
            </ul>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul
            className={`${
              isHome
                ? "text-white menu menu-horizontal px-1 font-1"
                : "text-black menu menu-horizontal px-1 font-1"
            }`}
          >
            {navLink}
          </ul>
        </div>
      </div>
      <div className="flex-none flex justify-center items-center">
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn bg-transparent btn-circle"
          >
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`${
                  isHome ? "text-white h-5 w-5" : "text-black h-5 w-5"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />{" "}
              </svg>
              <span className="badge badge-sm text-white bg-indigo-600 py-3 rounded-full indicator-item">
                {count}
              </span>
            </div>
          </div>
          <div
            tabIndex={0}
            className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
          >
            <div className="card-body">
              <span className="text-lg font-bold"> {count} Items</span>
              <span className="text-info">Subtotal: $999</span>
              <div className="card-actions">
                <Link to="/dashboard">
                  <button className="btn btn-primary btn-block">
                    View cart
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="dropdown dropdown-end ml-4 btn bg-transparent btn-circle">
          <div className="w-5 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`${
                isHome ? "text-white h-5 w-5" : "text-black h-5 w-5"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
