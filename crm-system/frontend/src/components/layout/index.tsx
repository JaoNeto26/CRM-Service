import { Outlet } from "react-router";
import Sidebar from "../sidebar";
import "./style.css"

function Layout() {
    return (
        <div className="layout-flex_box">
            <Sidebar/>

            <main className="outlet-content">
                <Outlet/>
            </main>
        </div>
 )
}

export default Layout;