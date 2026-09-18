import { Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div className="app">
            <div className="main">
                <Outlet />
            </div>
        </div>
    )
}

export default Layout