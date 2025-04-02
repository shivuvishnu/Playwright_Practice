import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/api";

function FilmList() {
    const [filmsList, SetFilms] = useState([]);
    const getFilms = () => {
        api.films.listFIlms().then((result) => {
            if (result.data && result.data.length > 0) {
                const { data = [] } = result;
                SetFilms(data);
            }
        })
    }
    useEffect(() => {
        getFilms();
    }, []);
    return (
        <div>
            <div className="core-page-main">
                <div className="core-page-header">
                    <div className="brd-crums">
                        <Link><span className="back-path">Admin</span></Link>
                        <span className="seperator">/</span>
                        <span className="current-path">Films</span>
                    </div>
                    <div className="header-right-items">
                        {/* <button>Test</button> */}
                    </div>
                </div>
                <div className="core-inner">
                    <h3 className="page-heading">Films</h3>
                    <div className="page-body">
                        <ul className="m-0 p-0">
                            {filmsList.map((ele, i) => (
                                <li id={i} key={i} className="m-0 list-item">
                                    <div className="list-content">
                                        {ele.ID} - {ele.Title}
                                    </div>
                                    <div className="list-actions">
                                        <Link to={`/admin/films/filmDetails/${ele.ID}`}>
                                            <button className="btmSmall">Edit</button>
                                        </Link>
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

export default FilmList;