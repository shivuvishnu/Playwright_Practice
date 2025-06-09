import { Route, Switch } from "react-router-dom";
import FilmDetails from "./FilmDetails";
import FilmList from "./filmList";

function Films({ match }) {
    return (
        <>
            <Switch>
                <Route path={`${match.path}`} component={FilmList} exact></Route>
                <Route path={`${match.path}/filmDetails/:filmID`} component={FilmDetails}></Route>
            </Switch>
        </>

    )
}

export default Films;