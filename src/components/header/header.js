import jioImage from "../../assets/jioworldcenter.png";
import { Link } from "react-router-dom";
import "./header.css";
import { useLocation } from "react-router-dom";

function Header() {
    const location = useLocation();
    const isAdminRoute = location.pathname === "/admin";
    
    return (
        <div className="HeadMainFixed">
            <div className="HeaderDiv">
                <div className="ImageDiv">
                    <img src={jioImage} alt="header"></img>
                </div>
                {!isAdminRoute &&
                <a href="#" onClick={() => window.location.href = "/admin"} className="HeaderLink">
                    Logout
                </a>}
                {/* <Router> */}
                {/* <div className="MenuList">
                    <div className="MenuItem">
                        <Link to="/home">Home</Link>
                    </div>
                    <div className="MenuItem">
                        <Link to="/films">Today's Films</Link>
                    </div>
                    <div className="MenuItem">Magazine </div>
                    <div className="MenuItem">Offers </div>
                    <div className="MenuItem">
                        <Link to="/admin">Admin</Link>
                    </div>
                </div> */}
                {/* </Router> */}
            </div>
        </div>)
}

export default Header;