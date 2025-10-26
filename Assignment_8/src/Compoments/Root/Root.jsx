import Header from "../Header-Footer/Header";
import Footer from "../Header-Footer/Footer";
import { Outlet } from "react-router-dom";

export default function Root() {
  return (
    <div className="flex flex-col justify-between">
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
}
