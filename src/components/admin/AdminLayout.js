import { Route, Switch, useParams, useRouteMatch, Link } from "react-router-dom";
import Login from "./login/login";
import Sidebar from "./sidebar/sidebar";
import "./adminlayout.css";
import Films from "./films/films";
import Cinemas from "./cinemas/cinemas";
import { useEffect } from "react";
import UsersRoutes from "./users/userRoutes";


function Topic() {
    let { testone } = useParams();
    return (
        <div>
            <h3>Test Topic</h3>
            <h3>Requested topic ID: {testone}</h3>
        </div>
    );
}

function AfterLogin({ path, component }) {
    useEffect(() => {
        console.log("fired for after logi component");
    });
    return (
        <div className="AdminActions">
            <Sidebar></Sidebar>
            <div className="adminActChild">
                <Route path={path} component={component}></Route>
            </div>
        </div>
    )
}

function AdminLayout({ match }) {
    let { path, url } = useRouteMatch();
    return (
        <div className='AdminModule'>
            <Switch>
                <Route path={`${match.path}`} component={Login} exact></Route>
                <Route path={`${match.path}/login`} component={Login}></Route>
                <AfterLogin path={`${match.path}/films`} component={Films}></AfterLogin>
                <AfterLogin path={`${match.path}/cinemas`} component={Cinemas}></AfterLogin>
                <AfterLogin path={`${match.path}/users`} component={UsersRoutes}></AfterLogin>
            </Switch>
        </div>
    )
}



export default AdminLayout;