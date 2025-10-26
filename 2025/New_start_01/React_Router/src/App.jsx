import {Link, Route, Routes} from "react-router-dom"
import Home from "./Compoment/Home/Home"
import About from "./Compoment/About/About"
import Contact from "./Compoment/Contact/Contact"
import Dashboard from "./Compoment/Dashboard/Dashboard"
import Login from "./Compoment/Auth/Login"
import Register from "./Compoment/Auth/Register"
import Setting from "./Compoment/Auth/Setting"
import Myaccount from "./Compoment/Auth/Myaccount"



function App() {
  
  return (
    <>
    <div>
          <nav>
                <ul>
                    <Link to="/" >Home</Link>
                      <Link to="/about" >About</Link>
                      <Link to="/Contact">Contact</Link>
                      <Link to="/dashboard">Dashboar</Link>
                    </ul>
                </nav>
            </div>
        <h1 className="text-4xl text-blue-700 text-center mt-12">Hello React</h1>
      <div>
        <Routes>
          <Route index  path="/" element={<Home></Home>}></Route>
          <Route index path="/about" element={<About></About>}></Route>
          <Route index path="/contact" element={<Contact></Contact>}></Route>
          <Route path="dashboard" element={<Dashboard></Dashboard>}>
              <Route path="login" element={<Login></Login>}></Route>
              <Route path="register" element={<Register></Register>}></Route>
              <Route path="setting" element={<Setting></Setting>}></Route>
              <Route path="account" element={<Myaccount></Myaccount>}></Route>
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App
