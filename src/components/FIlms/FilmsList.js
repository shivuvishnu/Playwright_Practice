import api from "../../api/api";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function FilmsList(props) {
    const [Films, setFilms] = useState(null);
    function getListofEvents(obj) {
        api.films.listFilmsEndUser(obj).then((result) => {
            if (result.data) {
                setFilms(result.data)
            }
        })
    }
    const TimeFormat = (inpDate) => {
        let date = new Date(inpDate).toLocaleTimeString();
        return `${date.split(":")[0]}:${date.split(":")[1]} ${date.split(" ")[1]}`
    }
    const todayFilms = () => {
        const fromDate = new Date();
        const toDate = new Date(fromDate)
        toDate.setDate(toDate.getDate() + 1);
        getListofEvents({ fromDate, toDate });
    }
    const tomorrowFilms = () => {
        const fromDate = new Date(new Date());
        fromDate.setDate(fromDate.getDate() + 1);
        const toDate = new Date(fromDate)
        toDate.setDate(toDate.getDate() + 1);
        getListofEvents({ fromDate, toDate });
    }
    useEffect(() => {
        console.log(props);
        todayFilms();
    }, [])

    return (
        <div className="header-next">
            <div className="main-page">
                <div className="cards-block">
                    <div className="card-title">Films</div>
                    <button className="btn btn-secondary btn-sm" onClick={() => { todayFilms(); }}>Today</button> &nbsp;
            <button className="btn btn-secondary btn-sm" onClick={() => { tomorrowFilms(); }}>Tomorrow</button> &nbsp;
            <div className="card-items">
                        {(Films && <>
                            {Films.map((event, i) =>
                                <div className="film-card" key={`${i}-i`} >
                                    <div className="film-poster">
                                        {event.LocalDetails && event.LocalDetails.isImageSet ? <>
                                            <img src={`http://localhost:3200/images/poster-${event.ID}.jpg`} alt="cms"></img>
                                        </> : <>
                                                {/* <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/movie-poster-template-design-21a1c803fe4ff4b858de24f5c91ec57f_screen.jpg?ts=1574144362"></img> */}
                                            </>}
                                        <span className="title">{event.DistributorName}</span>
                                        <span className="rating">{event.LocalDetails ? event.LocalDetails.rating : "0"}</span>
                                    </div>
                                    <div className="film-details">
                                        <div className="date">
                                            {event.FilmSessions && <>
                                                {event.FilmSessions.map((session, i) =>
                                                    <Link to={`/films/filmDetails/${session.sessionId}`} key={i}>
                                                        <span className="time-slots">{TimeFormat(session.startTime)}</span>
                                                    </Link>
                                                )}
                                            </>}
                                            {/* <span>Tuesday</span>
                                                <h4>08</h4>
                                                <span>December</span> */}
                                        </div>
                                        <div className="Details">
                                            <h6>{event.Title}</h6>
                                            <div>{event.LocalDetails ? event.LocalDetails.description : "No Description Avaliable"}</div>
                                            <div>{event.LocalDetails ? 'Rs.' + event.LocalDetails.Price : "Rs. 0"}</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>)}
                    </div>
                </div>
            </div>
        </div>
    )
}
export default FilmsList;