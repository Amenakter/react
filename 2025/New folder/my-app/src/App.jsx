import { Route, Routes } from "react-router";
import Header from "./Component/Header/Header";
import Home from "./Component/Pages/Home";
import Contact from "./Component/Pages/Contact";
import About from "./Component/Pages/About";
import Services from "./Component/Pages/Service";
import Reuseable from "./Component/reuseable";

function App() {
  return (
    <div>
      <Header></Header>
      <div className="lg:px-18">
        <Routes>
          <Route path="*" element={<Home></Home>}></Route>
          <Route path="/about" element={<About></About>}></Route>
          <Route path="contact" element={<Contact></Contact>}></Route>
          <Route path="/services" element={<Services></Services>}></Route>
          <Route path="/reuseable" element={<Reuseable></Reuseable>}></Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;
