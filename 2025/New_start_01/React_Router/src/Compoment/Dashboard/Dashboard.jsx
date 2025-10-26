import { Link, Outlet } from "react-router";

export default function Dashboard(){

    return(
        <>
        <div>
            <div>
                <nav>
                    <ul>
                        <Link to="login" className="pe-2">Login</Link>
                        <Link to="Register" className="pe-2">Register</Link>
                        <Link to="setting" className="pe-2">Setting</Link>
                        <Link to="account" className="pe-2">My Account</Link>
                    </ul>
                </nav>
            </div>
           
            <Outlet/>
        </div>
        </>
    )
}