import { NavLink } from "react-router";
import { useAuth } from "../contexts/authContext";

import OalTitle from "../assets/OAL.svg";

const Nav = () => {
    const { user } = useAuth();

    const navClass = ({ isActive }) => "relative transition-all duration-300 ease-in-out cursor-default after:absolute after:transition-all after:bottom-0 after:h-[2px] hover:after:left-[0%] hover:after:w-[100%] pb-1 " + (
        isActive? 
        "text-amber-400 font-bold after:left-[0%] after:w-[100%] after:bg-amber-400"
        : 
        "text-black after:left-[32.5%] after:w-[25%] after:bg-black"
    );

    const NavItem = ({ to, children }) => (
        <li>
            <NavLink to={to} className={navClass}>
                {children}
            </NavLink>
        </li>
    );

    return (
        <nav className=" top-0 grid items-center justify-items-center w-full h-20 px-6 grid-cols-[1fr_1fr_1fr_1fr_1fr]">
            <img src={OalTitle} className="h-10 w-auto col-2" alt="Logo" />

            <ul className="flex gap-10 col-3">
                <NavItem to="/">Home</NavItem>
                <NavItem to="/shop">Shop</NavItem>

                {user ? (
                    <>
                        <NavItem to="/cart">Cart</NavItem>
                        <NavItem to="/profile">Profile</NavItem>
                    </>
                ) : (
                    <>
                        <NavItem to="/signup">SignUp</NavItem>
                        <NavItem to="/login">Login</NavItem>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Nav;