import Hero from "./Hero";
import img from "../../../assets/Frame8.png";
import Products from "./Products";

export default function Home() {
  return (
    <>
      <Hero></Hero>
      <div className="lg:w-5xl m-auto px-8 lg:px-0">
        <img src={img} alt="" className="lg:mt-[-200px] mt-[-70px]" />
      </div>
      <Products></Products>
    </>
  );
}
