import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { Input } from "reactstrap";
import api from "../../../api/api";
import "./film.css";

function FilmDetails() {

    let { filmID } = useParams();
    const [Title, setTitle] = useState("");
    const [poster, setposterPic] = useState();
    const [localData, setLocalData] = useState(null);
    const { register, handleSubmit, errors, control, setValue } = useForm({
        mode: "onChange",
        reValidateMode: "onChange",
    });

    const getFilmDetails = () => {
        api.films.filmDetails(filmID).then((result) => {
            if (result.data && result.data.masterData != null) {
                setValue('filmid', result.data.masterData.ID);
                setValue('Title', result.data.masterData.Title);
                setTitle(result.data.masterData.Title);
                setLocalData(result.data.localData);
                if (result.data.localData != null) {
                    setValue('rating', result.data.localData.rating);
                    setValue('language', result.data.localData.language);
                    setValue('description', result.data.localData.description);
                    setValue('Price', result.data.localData.Price);
                }
                setposterPic(`http://localhost:3200/images/poster-${filmID}.jpg`)
            }
        });
    }

    const saveLocalDetails = (data) => {
        let body = {
            filmid: data.filmid,
            rating: data.rating,
            description: data.description,
            language: data.language,
            Price: +data.Price
        }
        api.films.updatefilmDetails(body).then((res) => {
            console.log(res);
        })
    }
    useEffect(() => {
        getFilmDetails();
    }, []);
    return (
        <div>
            <div className="core-page-main">
                <div className="core-page-header">
                    <div className="brd-crums">
                        <Link to="/admin"><span className="back-path">Admin</span></Link>
                        <span className="seperator">/</span>
                        <Link to="/admin/films"><span className="back-path">Films</span></Link>
                        <span className="seperator">/</span>
                        <span className="current-path">Film Details - {filmID}</span>
                    </div>
                    <div className="header-right-items">
                        <button type="submit" form="updateFilmData" className="buttonPrimary">Update</button>
                    </div>
                </div>
                <div className="core-inner">
                    <h3 className="page-heading">{Title}</h3>
                    <div className="page-body">
                        <form onSubmit={handleSubmit(saveLocalDetails)} id="updateFilmData">
                            <div className="Film-details">
                                <div className="FilmPicture">
                                    <input type="file"
                                        hidden
                                        name="posterImage"
                                        id="posterImage"
                                        accept={"image/*"}
                                        onChange={(d) => {
                                            if (d.target.files.length > 0 && d.target.files[0] != null) {
                                                const formData = new FormData();
                                                formData.append("posterImage", d.target.files[0], d.target.files[0]);
                                                api.films.uploadposter(filmID, formData).then((res) => {
                                                    console.log(res)
                                                });
                                            }
                                            setposterPic(URL.createObjectURL(d.target.files[0]));
                                        }}
                                    />
                                    <label htmlFor="posterImage">
                                        {(localData && localData.isImageSet) ? <><img src={poster} /></> : <><img src={poster} /></>}
                                    </label>
                                </div>
                                <div className="Filminputs">
                                    <div className="formelement">
                                        <label>Film Id</label>
                                        <Input innerRef={register({ required: true })} id="filmid" name="filmid" className="No-input form-control" />
                                    </div>
                                    <div className="formelement">
                                        <label>Name</label>
                                        <Input className="form-control No-input" innerRef={register({ required: true })} name="Title" id="Title" />
                                    </div>
                                    <div className="formelement">
                                        <label>Description</label>
                                        <Input className="form-control" innerRef={register({ required: true })} name="description" id="description" />
                                    </div>
                                    <div className="formelement">
                                        <label>Rating</label>
                                        <Input className="form-control" innerRef={register({ required: true })} name="rating" id="rating" />
                                    </div>
                                    <div className="formelement">
                                        <label>Language</label>
                                        <Input className="form-control" innerRef={register({ required: true })} name="language" id="language" />
                                    </div>
                                    <div className="formelement">
                                        <label>Price</label>
                                        <Input type="number" className="form-control" innerRef={register({ required: true })} name="Price" id="Price" />
                                    </div>
                                </div>
                            </div>
                            <div className="pt-2">
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FilmDetails;