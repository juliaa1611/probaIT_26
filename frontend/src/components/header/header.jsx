import "./header.css"
import Logo from "../../assets/logo.png"
import Vlog from "../../assets/vlogimg.png"
import { NavLink } from 'react-router-dom'

export default function Header() {
    return (
        <header className="header-container">
            <div className="logo">
                <img src={Vlog} className="vlog" />
                <img src={Logo} className="IT" />
            </div>
            <nav className="nav-bar">
                <button className="nav-button">Search</button>
                <NavLink to="/Login">
                    <button className="nav-button">Login</button>
                </NavLink> 
                <NavLink to="/Signup">
                    <button className="nav-button">Register</button>
                </NavLink>
            </nav>
        </header>
    );
}