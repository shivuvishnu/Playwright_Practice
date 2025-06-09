import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardBody, Input } from "reactstrap";
import api from "../../../api/api";
import "./film.css";
import RightCaret from "../../../assets/right-caret.svg";
import Moment from "react-moment";
import ReactSwitch from "react-switch";
import { Toast, ToastBody } from "reactstrap";
import CustomCheckbox from "../ui/Checkbox";

function FilmDetails() {

    let { filmID } = useParams();
    const [formState, setFormState] = useState({
        filmid: "",
        title: "",
        rating: "",
        language: "",
        description: "",
        venue: "",
        eventDuration: "",
        imageUrl: "",
        popUpDisclaimer: "",
        seatDisclaimer: "",
        gdprEnabled: false,
        allSessions: []
    });
    const [sessionConfig, setSessionConfig] = useState([])
    const [show, setShow] = useState(false);

    const getFilmDetails = () => {
        api.films.filmDetails({ filmID }).then((result) => {

            if (result.data.cmsData === null) {
                setFormState(prev => ({
                    ...prev,
                    "title": result.data.Title,
                    "filmid": result.data.ID,
                    "rating": result.data.Rating,
                    "language": "",
                    "eventDuration": result.data.RunTime,
                    "description": result.data.ShortSynopsis,
                    "venue": result.data.screenName,
                    "imageUrl": "",
                    "allSessions": result.sessions
                }));
            }
            else {
                setFormState(prev => ({
                    ...prev,
                    "title": result.data.cmsData.name,
                    "filmid": result.data.cmsData.filmid,
                    "rating": result.data.cmsData.rating,
                    "language": result.data.cmsData.language,
                    "eventDuration": result.data.cmsData.RunTime,
                    "description": result.data.cmsData.description,
                    "venue": result.data.cmsData.screenName,
                    "imageUrl": "",
                    "popUpDisclaimer": result.data.cmsData.popUpDisclaimer,
                    "seatDisclaimer": result.data.cmsData.seatDisclaimer,
                    "allSessions": result.sessions,
                    "gdprEnabled": result.data.cmsData.gdprEnabled
                }));
            }

        });
    }

    const onCheckBoxChange = (id, field, checked) => {
        setSessionConfig(prevConfig => {
            const index = prevConfig.findIndex(cfg => cfg.SessionId === id);
            console.log("Index of Session Config", index)
            if (index !== -1) {
                // Update existing config
                const updatedConfig = [...prevConfig];
                console.log("Updating Session Config", updatedConfig[index])
                updatedConfig[index] = {
                    ...updatedConfig[index],
                    "seatConfig": {
                        ...updatedConfig[index].seatConfig,
                        [field]: checked
                    }
                };
                console.log("Updated Session Config", updatedConfig[index])
                return updatedConfig;
            } else {
                // Add new config
                return [
                    ...prevConfig,
                    {
                        SessionId: id, "seatConfig": {
                            [field]: checked
                        }
                    }
                ];
            }
        });
        console.log("SessionConfig", sessionConfig);
    };

    const getSeatConfigValue = (sessionId, field) => {
        const config = sessionConfig.find(cfg => cfg.SessionId === sessionId);
        console.log("Found Config", config)
        console.log("Checking Session Config", config?.seatConfig && field in config?.seatConfig)
        return config && config.seatConfig && field in config.seatConfig ? config.seatConfig[field] : null;
    };

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        if (value.length > 200 && (name === "seatDisclaimer" || name === "popUpDisclaimer")) {
            return;
        }
        else {
            setFormState(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const saveData = () => {
        console.log(sessionConfig)
        const { filmid, rating, description, language, venue, imageUrl, title, eventDuration, seatDisclaimer, popUpDisclaimer, gdprEnabled } = formState
        // Ensure each sessionConfig has both 'bunching' and 'orphan' keys in seatConfig
        const updatedSessionConfig = sessionConfig.map(cfg => ({
            ...cfg,
            seatConfig: {
                bunching: cfg.seatConfig?.bunching ?? false,
                orphan: cfg.seatConfig?.orphan ?? false
            }
        }));

        let body = {
            filmid,
            imageUrl,
            title,
            rating,
            description,
            language,
            runtime: eventDuration,
            screenName: venue,
            seatDisclaimer,
            popUpDisclaimer,
            sessionSeatConfig: updatedSessionConfig,
            gdprEnabled
        }
        api.films.updatefilmDetails(body).then((res) => {
            console.log(res);
            showToast();
        })
    }

    const showToast = () => {
        setShow(true);
        setTimeout(() => setShow(false), 3000);
    };

    useEffect(() => {
        getFilmDetails();
    }, []);
    return (
        <div>
            <div
                style={{
                    position: 'fixed',
                    top: '4rem',
                    right: '1rem',
                    zIndex: 1050,
                    backgroundColor: "white"
                }}
            >
                <Toast isOpen={show}>
                    <ToastBody>
                        Event saved successfully!
                    </ToastBody>
                </Toast>
            </div>
            <div className="core-page-main">
                <div className="core-page-header">
                    <div className="brd-crums">
                        <span className="back-path">Admin</span>
                        <span className="seperator">
                            <img src={RightCaret} alt="rightCaret" />
                        </span>
                        <span className="current-path">Events</span>
                        <span className="seperator">
                            <img src={RightCaret} alt="rightCaret" />
                        </span>
                        <span className="current-path">Add New Event</span>
                    </div>
                </div>
                <div className="core-inner">
                    <div className="row row-cols-2 mb-4">
                        <div className="col border-right">
                            <div style={{ marginBottom: "20px", fontWeight: 600 }} className="page-heading">Event Details</div>
                            <div className="row row-cols-2">
                                <div className="col mb-4">
                                    <div className="input-labels">Event ID</div>
                                    <Input disabled value={formState.filmid} id="filmid" name="filmid" className="form-control" onChange={onChangeHandler} />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Title</div>
                                    <Input disabled value={formState.title} id="title" name="title" className="form-control" onChange={onChangeHandler} />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Venue</div>
                                    <Input disabled value={formState.venue} id="venue" name="venue" className="form-control" onChange={onChangeHandler} />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Age Limit</div>
                                    <Input value={formState.rating} id="rating" name="rating" className="form-control" onChange={onChangeHandler} />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Event Duration</div>
                                    <div className="input-group border rounded d-auto bg-white">
                                        <div className="input-group-append">
                                            <Input className="form-control border-0" value={formState.eventDuration} onChange={onChangeHandler} id="eventDuration" name="eventDuration" placeholder="00" />
                                            <span className="input-group-text p-2 bg-white border-0" id="basic-addon1">
                                                mins
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Description</div>
                                    <Input value={formState.description} id="description" name="description" className="form-control" placeholder="Select" onChange={onChangeHandler} />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Event Image URL</div>
                                    <Input value={formState.imageUrl} id="imageUrl" name="imageUrl" className="form-control" placeholder="Paste URL" onChange={onChangeHandler} />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">GDPR Activated</div>
                                    <div >
                                        <ReactSwitch onColor="#C5299B" onChange={checked => setFormState(prev => ({
                                            ...prev,
                                            gdprEnabled: checked
                                        }))} checked={formState.gdprEnabled || false} />
                                    </div>
                                </div>
                            </div>
                            <div className="input-labels mb-3">
                                Disclaimer
                            </div>
                            <div className="input-labels">Pop Box Disclaimer</div>
                            <Input type="textarea" style={{ fontSize: "14px", resize: "none" }} className="form-control mb-2"
                                id="popUpDisclaimer" name="popUpDisclaimer" onChange={onChangeHandler} value={formState.popUpDisclaimer}
                                rows="7"
                                placeholder="eg: 
                                -For all ages
                                -Children under 3 are not permitted
                                -No photo or video permitted during the show
                                -Food & beverages are not permitted inside the theatre
                                -This production uses theatrical haze, flashing lights, & fog
                                -Doors to the theatre open 30mins" />
                            <div className="input-limit d-flex justify-content-end mb-3">
                                {formState?.disclaimer?.length || 0} / 200
                            </div>
                            <div className="input-labels">Seat Disclaimer</div>
                            <Input type="textarea" style={{ fontSize: "14px", resize: "none" }} className="form-control mb-2"
                                id="seatDisclaimer" name="seatDisclaimer" onChange={onChangeHandler} value={formState.seatDisclaimer}
                                rows="7"
                                placeholder="eg: 
                                    Each guest is required to carry a valid ticket. This exhibit is open for all ages. Children under the age of 13 need to be accompanied by an adult.
                                    Senior citizens, children under 7 years, and students of Fine Art, Interior Design and Architecture must book their free ticket online to gain entry. Free tickets are valid for Art House exhibition only. Valid ID proof required at entry.
                                    Art House is wheel chair accessible. Large bags, bag packs, strollers, stationery, food & beverages are not permitted inside the exhibition.
                                    Visitors are requested to arrive on time as per the timeslot booked. Late entries will only be considered till 10mins after the allotted time." />
                            <div className="input-limit d-flex justify-content-end mb-3">
                                {formState?.disclaimer?.length || 0} / 200
                            </div>
                        </div>
                        <div className="col">
                            <div className="input-labels mb-3">
                                Set Seat rule
                            </div>
                            <div className="row row-cols-1">
                                {formState.allSessions.map((session, index) => (
                                    session.sessions.map((eachSession, i) => {
                                        return (
                                            <div className="col mb-4">
                                                <Card className="border-0">
                                                    <CardBody>
                                                        <div className="d-flex align-items-center justify-content-between">
                                                            <div>
                                                                <div className="show-heading">SHOW</div>
                                                                <div className="show-time">
                                                                    <Moment format="hh:mm a, DD MMM YYYY">
                                                                        {eachSession.startTime}
                                                                    </Moment>
                                                                </div>
                                                            </div>
                                                            <div>
                                                                <div className="d-flex align-items-center">
                                                                    <div className="form-check">
                                                                        <CustomCheckbox
                                                                            label="Bunching"
                                                                            checked={getSeatConfigValue(eachSession.sessionId, "bunching") !== null &&
                                                                                getSeatConfigValue(eachSession.sessionId, "bunching") !== undefined
                                                                                ? getSeatConfigValue(eachSession.sessionId, "bunching")
                                                                                : eachSession.bunching}
                                                                            onChange={(e) => onCheckBoxChange(eachSession.sessionId, "bunching", e.target.checked)}
                                                                        />
                                                                    </div>
                                                                    <div className="form-check ml-3">
                                                                        <CustomCheckbox
                                                                            label="Orphan Seat"
                                                                            checked={getSeatConfigValue(eachSession.sessionId, "orphan") !== null &&
                                                                                getSeatConfigValue(eachSession.sessionId, "orphan") !== undefined
                                                                                ? getSeatConfigValue(eachSession.sessionId, "orphan")
                                                                                : eachSession.orphan}
                                                                            onChange={(e) => onCheckBoxChange(eachSession.sessionId, "orphan", e.target.checked)}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </CardBody>
                                                </Card>
                                            </div>
                                        )
                                    })
                                ))}
                            </div>
                        </div>
                    </div>


                    <div className="d-flex align-items-center justify-content-end mt-3">
                        <button onClick={saveData} type="submit" form="updateFilmData" className="create-user-btn" style={{ width: "150px" }}>Save</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FilmDetails;