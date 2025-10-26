import { NavLink } from "react-router-dom";
export default function Header() {
  return (
    <>
      <div class="navbar bg-base-200 shadow-sm">
        <div class="navbar-start">
          <div class="dropdown">
            <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabindex="0"
              class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink to="/">Home </NavLink>
              <NavLink to="/about">About</NavLink>
              <li>
                <NavLink to="/services">Services</NavLink>
                <ul class="p-2">
                  <li>
                    <NavLink to="service-1">service-1 </NavLink>
                  </li>
                  <li>
                    <NavLink to="service-2">service-2 </NavLink>
                  </li>
                </ul>
              </li>
              <li>
                <NavLink to="/contact">Contact</NavLink>
              </li>
              <li>
                <NavLink to="/reuseable">Form</NavLink>
              </li>
            </ul>
          </div>
          <a class="btn btn-ghost text-xl pl-18">daisyUI</a>
        </div>
        <div class="navbar-center hidden lg:flex">
          <ul class="menu menu-horizontal px-1">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="about">About </NavLink>
            </li>
            <li>
              <details>
                <summary>
                  <NavLink to="/services">Services</NavLink>
                </summary>
                <ul class="">
                  <li>
                    <NavLink to="service-1">service-1 </NavLink>
                  </li>
                  <li>
                    <NavLink to="service-2">service-2 </NavLink>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
            <li>
              <NavLink to="/reuseable">Form</NavLink>
            </li>
          </ul>
        </div>
        <div class="navbar-end lg:pe-18">
          <a class="btn">Login/Sign-up</a>
        </div>
      </div>
    </>
  );
}
