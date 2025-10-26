import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <div className="hero bg-purple-600 lg:min-h-[600px] min-h-[400px] flex justify-center items-start">
      <div className="hero-content text-center">
        <div className="lg:px-18">
          <h1 className="lg:text-7xl text-3xl lg:leading-22 font-bold text-white">
            Upgrade Your Tech Accessorize with Gadget Heaven Accessories
          </h1>
          <p className="py-6 lg:px-45 text-white">
            Explore the latest gadgets that will take your experience to the
            next level. From smart devices to the coolest accessories, we have
            it all!
          </p>
          <NavLink to="/dashboard">
            <button className="btn btn-primary bg-white rounded-full border-0 text-black">
              Shop Now
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}
