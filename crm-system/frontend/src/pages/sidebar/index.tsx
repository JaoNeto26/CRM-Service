import { NavLink } from "react-router";
import "./style.css"

function Sidebar() {

    return (
        <aside className="sidebar">
            <h2 className="brand-name">Bem vindo!</h2>
            <nav className="nav-browser">
                <NavLink to="/home" className="nav-link">
                <i className="ti ti-home"></i>
                Home</NavLink>
                <NavLink to="/calendar" className="nav-link">
                <i className="ti ti-calendar"></i>
                Calendar
                </NavLink>
                {/* <NavLink to="/" className="nav-link">Teste</NavLink>
                <NavLink to="/" className="nav-link">Teste</NavLink>
                <NavLink to="/" className="nav-link">Teste</NavLink>
                <NavLink to="/" className="nav-link">Teste</NavLink> */}
            </nav>
        </aside>
    )
};

export default Sidebar;