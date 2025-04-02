import { Link, useRouteMatch } from "react-router-dom";
import "./sidebar.css";

function Sidebar({ match }) {
    let { path, url } = useRouteMatch();
    return (
        <div className="AdminSidebar">
            <ul className='MainMenus'>
                <Link to={`${url}/films`}><li className="MainMenuItem">Films</li></Link>
                <Link to={`${url}/cinemas`}><li className="MainMenuItem">Cinemas</li></Link>
                <Link to={`${url}/users`}><li className="MainMenuItem">Users</li></Link>
                {/* <li className="MainMenuItem">Cinemas
                    <ul>
                        <li>Test</li>
                        <li>Test</li>
                        <li>Test</li>
                    </ul>
                </li> */}
                <li className="MainMenuItem">logout</li>
            </ul>
        </div>
    )
}

export default Sidebar;