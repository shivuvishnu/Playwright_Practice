import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/api";

function UsersList() {
    const [usersList, SetUsers] = useState([]);
    const getUsers = () => {
        api.users.listUsers().then((result) => {
            if (result.data && result.data.length > 0) {
                const { data = [] } = result;
                SetUsers(data);
            }
        })
    }

    useEffect(() => {
        getUsers();
    }, []);

    const deleteUser = (id) => {
        api.users.deleteUser(id).then((result) => {
            if(result.statusCode == 200){
                getUsers();
            }
        })
    }

    return (
        <div>
            <div className="core-page-main">
                <div className="core-page-header">
                    <div className="brd-crums">
                        <Link><span className="back-path">Admin</span></Link>
                        <span className="seperator">/</span>
                        <span className="current-path">Users</span>
                    </div>
                    <div className="header-right-items">
                        <Link to={`/admin/users/userDetails`}>
                            <button className="btmSmall" >Create User</button>
                        </Link>
                    </div>
                </div>
                <div className="core-inner">
                    <h3 className="page-heading">Users</h3>
                    <div className="page-body">
                        <ul className="m-0 p-0">
                            {usersList.map((ele, i) => (
                                <li id={i} key={i} className="m-0 list-item">
                                    <div className="list-content">
                                        {ele._id} - {ele.name} - {ele.email} - {ele.phoneNo} - {ele.gender} - {ele.country}
                                    </div>
                                    <div className="list-actions">
                                        <Link to={`/admin/users/userDetails/${ele._id}`} >
                                            <button className="btmSmall">Edit</button>
                                        </Link>
                                        <button type="button" id={"deleteUser-" + i} onClick={() => deleteUser(ele._id)} className="btmSmall">Delete</button>

                                    </div>
                                </li>
                            ))}
                        </ul>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default UsersList;