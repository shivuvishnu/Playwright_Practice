import { Link, useRouteMatch, useLocation } from "react-router-dom";
import "./sidebar.css";

function Sidebar({ match }) {
    let { path, url } = useRouteMatch();
    const { pathname } = useLocation()

    return (
        <div className="AdminSidebar">
            <ul className='MainMenus'>
                <Link to={`${url}/films`}><li className={`MainMenuItem ${pathname === `${url}/films` && "active"}`}>Events {pathname === `${url}/films` &&
                    <div className="AdminActive">
                    </div>} </li></Link>
                {/* <Link to={`${url}/cinemas`}><li className={`MainMenuItem ${pathname === `${url}/cinemas` && "active"}`}>Cinemas {pathname === `${url}/cinemas` &&
                    <div className="AdminActive">
                    </div>}</li></Link> */}
                <Link to={`${url}/users`}><li className={`MainMenuItem ${pathname === `${url}/users` && "active"}`}>Users {pathname === `${url}/users` && 
                <div className="AdminActive">
                </div>}</li></Link>
                {/* <li className="MainMenuItem">Cinemas
                    <ul>
                        <li>Test</li>
                        <li>Test</li>
                        <li>Test</li>
                    </ul>
                </li> */}
                {/* <li className="MainMenuItem">logout</li> */}
            </ul>
        </div>
    )
}

export default Sidebar;