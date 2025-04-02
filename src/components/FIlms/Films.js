import FilmDetails from "./FilmDetails";
import FilmsList from "./FilmsList";
import { Link, Route, Switch } from "react-router-dom";
import api from "../../api/api";
function Films({ match }) {



    return (
        <>
            <Switch>
                <Route path={`${match.path}`} component={FilmsList} exact></Route>
                <Route path={`${match.path}/filmDetails/:sessionID`} component={FilmDetails}></Route>
            </Switch>
        </>

    )
}
export default Films;