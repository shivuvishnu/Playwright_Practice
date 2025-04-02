import { Link, BrowserRouter as Router, } from "react-router-dom";
import jioImage from "../../assets/jioworldcenter.png";
import "./header.css";

function Header() {
    
    return (
        <div className="HeadMainFixed">
            <div className="HeaderDiv">
                <div className="ImageDiv">
                    <img src={jioImage}></img>
                </div>
                {/* <Router> */}
                <div className="MenuList">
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
                </div>
                {/* </Router> */}
            </div>
        </div>)
}

export default Header;