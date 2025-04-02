import { Link, Route, Switch } from "react-router-dom";
import api from "../../../api/api";
import UserDetails from "./userDetails";
import UsersList from "./usersList";

function UsersRoutes({ match }) {
    return (
        <>
            <Switch>
                <Route path={`${match.path}`} component={UsersList} exact></Route>
                {/* <Route path={`${match.path}/userDetails`} component={UserDetails}></Route> */}
                <Route path={`${match.path}/userDetails/:userId?`} component={UserDetails}></Route>
            </Switch>
        </>

    )
}

export default UsersRoutes;