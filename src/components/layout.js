import Header from "./header/header";
import Home from "./jioWelcome/home";
import { Router } from 'react-router';
import AdminLayout from "./admin/AdminLayout";
import {
    Switch,
    Route,
} from "react-router-dom";

import { history } from "../index.js";
import FilmDetails from "./FIlms/FilmDetails";
import Films from "./FIlms/Films";
import UsersRoutes from "./admin/users/userRoutes";

function Layout() {
    return (
        <>
            <Router history={history}>
                <Header></Header>
                <Switch>
                    {/* <Route path="/" exact><Home /></Route> */}
                    <Route path="/home"><Home /></Route>
                    <Route path="/films" component={Films}></Route>
                    <Route path="/filmDetails" component={FilmDetails}></Route>
                    <Route path="/admin" component={AdminLayout}></Route>
                    <Route path="/users" component={UsersRoutes}></Route>
                </Switch>
            </Router>
        </>
    );
}

export default Layout;
