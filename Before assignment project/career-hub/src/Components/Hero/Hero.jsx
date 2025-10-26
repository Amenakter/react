import heroBg from "../../assets/hero-bg.png";

export default function Hero() {
  return (
    <div className="hero bg-base-200 mb-16">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img src={heroBg} className="max-w-xl rounded-lg" />
        <div className="px-16">
          <h1 className="text-7xl font-bold font-Roboto">
            One Step Closer To Your{" "}
            <span className="text-indigo-400">Dream Job</span>
          </h1>
          <p className="py-6 font-Poppins text-xl">
            Explore thousands of job opportunities with all the information you
            need. Its your future. Come find it. Manage all your job application
            from start to finish.
          </p>
          <button className="btn bg-linear-to-r/oklab from-indigo-400 to-violet-400 text-white">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
