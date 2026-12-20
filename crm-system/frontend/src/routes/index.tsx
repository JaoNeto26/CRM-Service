import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "../pages/layout"
import Calendar from "../pages/calendar";
import Home from "../pages/home";
import Login from "../pages/login";

function router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="/calendar" element={<Calendar />} />
                    <Route path="/home" element={<Home />} />
                </Route>

                <Route path="/login" element={<Login />} />
                <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default router;
