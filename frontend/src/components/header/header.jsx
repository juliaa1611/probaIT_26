import "./header.css"
import Logo from "../../assets/logo.png"
import Vlog from "../../assets/vlogimg.png"

export default function Header () {
    return(
        <header className="header-container">
            <div className="logo">
                <img src={Vlog} className="vlog"/>
                <img src={Logo} className="IT"/>
            </div>
            <nav className="nav-bar">
                <button className="nav-button">Search</button>
                <button className="nav-button">Login</button>
                <button className="nav-button">Register</button>
            </nav>
        </header>
    );
}