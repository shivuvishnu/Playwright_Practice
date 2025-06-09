import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Link } from "react-router-dom";
import api from "../../api/api";

function Space() {
    return <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
}


function FilmDetails(props) {
    let { sessionID } = useParams();
    const [session, setSession] = useState(null);
    const [film, setfilm] = useState(null);
    const [userSession, setUsersession] = useState('cbb0376460ba4ba0a7bd2552f13286fc');
    const [seatingPlan, setSeatingPlan] = useState(null);
    const [mainArea, setseatresponse] = useState(null);
    const [TicketQty, setTicketQty] = useState();

    console.log("===========",);
    api.eventTrack.trackEvent("Film", film);

    function getFilmSessions() {
        api.films.getFilmSessions({ sessionID: sessionID }).then((result) => {
            if (result.data) {
                const { Session, FilmData } = result.data;
                setSession(Session);
                setfilm(FilmData);
            }
        });
    }
    const TimeFormat = (inpDate) => {
        let date = new Date(inpDate).toLocaleTimeString();
        return `${date.split(":")[0]}:${date.split(":")[1]} ${date.split(" ")[1]}`
    }

    const bookinginit = () => {
        // api.Bookings.bookinginit({ "cinemaId": "0000000001" }).then((res) => {
        //     console.log(res);
        //     if (res && res.data && res.data) {
        //         setUsersession(res.data.userSessionId);
        getSeatlayout();
        //     }
        // }).catch((err) => {
        //     console.log(err);
        // });
    }
    const seatPrice = (AreaCategoryCode, seats) => {
        let body = {
            sessionId: sessionID,
            areaCategoryCode: AreaCategoryCode
        }
        api.Bookings.getPriceForArea(body).then((res) => {
            console.log(res);
            if (res.statusCode === 200 && res.data != null) {
                alert(res.data.priceInCents / 100);
                // let pricePerTickets = res.data.priceInCents / 100;
                // const body = {
                //     "userSessionId": '081836fbae4d4d119c8db77726a40b18',
                //     "CinemaId": "0000000001",
                //     "SessionId": sessionID,
                //     "SelectedSeats": [
                //         {
                //             "AreaCategoryCode": AreaCategoryCode,
                //             "AreaNumber": seats.seat.Position.AreaNumber,
                //             "RowIndex": seats.seat.Position.RowIndex,
                //             "ColumnIndex": seats.seat.Position.ColumnIndex
                //         }
                //     ]
                // }
                // this api is calling for procede add seats 
                // api.Bookings.procedeAddSeats(body).then((res) => {
                //     if (res.statusCode == 200 && res.data != null) {
                //         const body = {
                //             "UserSessionId": "081836fbae4d4d119c8db77726a40b18",
                //             "amount": pricePerTickets,
                //             "payer": {
                //                 "externalId": "",
                //                 "name": "Lalith Kumar",
                //                 "email": "lalith889@gmail.com",
                //                 "mobile": {
                //                     "number": "9704620705",
                //                     "countryCode": "91"
                //                 }
                //             }
                //         }

                //         // this api is call for jio payment init 
                //         api.payments.JIoPaymentInit(body).then((res) => {
                //             console.log("=========", res);
                //             if (res.statusCode == 200 && res.data != null) {
                //                 const body = {
                //                     'mid': res.data.mid,
                //                     'appidtoken': res.data.appidtoken,
                //                     'appaccesstoken': res.data.appaccesstoken,
                //                     'intentid': res.data.intentid
                //                 }
                //                 api.payments.jioPay(body).then((res) => {
                //                     console.log("======payment fgdfgf===", res);
                //                 })
                //             }
                //         })
                //     }
                // })


                const body = {
                    "UserSessionId": userSession,
                    "CinemaId": "0000000001",
                    "SessionId": sessionID,
                    "BookingMode": 0,
                    "TicketTypes": [
                        {
                            "TicketTypeCode": "0001",
                            "Qty": TicketQty
                        }
                    ],
                    "ReturnOrder": true,
                    "ReturnSeatData": true,
                    "UserSelectedSeatingSupported": true,
                    "SkipAutoAllocation": true
                }

                api.Bookings.bookSeats(body).then((res) => {
                    console.log("=========", res);
                })
            }

        })
    }

    function selectSeats() {
        var TicketNos = prompt("Please Enter number of seats", "1");
        // var TicketNos = 1;

        setTicketQty(TicketNos);

        if (TicketNos == null || TicketNos === "" || typeof (+TicketNos) != 'number') {
            console.log("Please enter valid no of seats");
        } else {
            const body = {
                "userSessionId": userSession,
                "areaCategoryCode": "0000000001",
                "SessionId": sessionID,
                "qty": TicketNos,
            }
            api.Bookings.addSeats(body).then((res) => {
                console.log(res);
                if (res && res.data && res.data.order) {
                    // getSeatlayout();
                }
            })
        }
    }
    var seats = [];
    function getSeatlayout() {
        api.Bookings.getSeatlayout({ cinemaId: "0000000001", sessionID: sessionID }).then((result) => {
            console.log(result);
            // let areas = [];
            if (result && result.data && result.data.SeatLayoutData) {
                setseatresponse(result.data.SeatLayoutData);
                let Areas = [];
                // setSeatingPlan(result.data.SeatLayoutData);
                result.data.SeatLayoutData.Areas.forEach(area => {
                    let area_O = area;
                    let row_O = [];
                    let clms = +area.ColumnCount;
                    area.Rows.forEach(row => {
                        let row_o_l = row;
                        let seat_O = [];
                        if (row.Seats.length === 0) {
                            row_O.push(row);
                        } else {
                            for (let i = 0; i < clms; i++) {
                                seat_O.push({ clm: i, isSeat: false, seat: {} });
                            }
                            row.Seats.map((seat) => {
                                seats.push(seat)
                                seat_O[seat.Position.ColumnIndex] = { clm: seat.Position.ColumnIndex, isSeat: true, seat: seat };
                            });
                            row_o_l.Seats = seat_O;
                            row_O.push(row_o_l);
                        }
                        area_O.Rows = row_O;
                    });
                    Areas.push(area_O);
                });
                console.log("=121===", seats)
                console.log(Areas);
                setSeatingPlan(Areas);
            }
        });
    }
    useEffect(() => {
        getFilmSessions();
    }, [])

    // const getRandomColor = () => {
    //     let maxVal = 0xFFFFFF; // 16777215
    //     let randomNumber = Math.random() * maxVal;
    //     randomNumber = Math.floor(randomNumber);
    //     randomNumber = randomNumber.toString(16);
    //     let randColor = randomNumber.padStart(6, 0);
    //     console.log(`#${randColor.toUpperCase()}`);
    //     return `#${randColor.toUpperCase()}`

    // }
    return (
        <div>
            {film && <>
                <div className="header-next">
                    <div className="main-page">
                        <div className="core-page-main">
                            <div className="core-page-header">
                                <div className="brd-crums">
                                    <Link to="/films"><span className="back-path">Films</span></Link>
                                    <span className="seperator">/</span>
                                    <span className="current-path">Film Details - {film.Title}</span>
                                </div>
                            </div>
                        </div>
                        <h5> &nbsp; </h5>
                        <div>
                            {/* {film && <> */}
                            <table>
                                <tr>
                                    <th>Title</th>
                                    <td><Space />{film.Title}</td>
                                </tr>
                                <tr>
                                    <th>ID</th>
                                    <td><Space />{film.ID}</td>
                                </tr>
                                <tr>
                                    <th>DistributorName</th>
                                    <td><Space />{film.DistributorName}</td>
                                </tr>
                                {session && <>
                                    <tr>
                                        <th>screenName</th>
                                        <td><Space />{session.screenName}</td>
                                    </tr>
                                    <tr>
                                        <th>screenNumber</th>
                                        <td><Space />{session.screenNumber}</td>
                                    </tr>
                                    <tr>
                                        <th>Date</th>
                                        <td><Space />{new Date(session.startTime).toDateString()}</td>
                                    </tr>
                                    <tr>
                                        <th>startTime</th>
                                        <td><Space />{TimeFormat(session.startTime)}</td>
                                    </tr>
                                    <tr>
                                        <th>endTime</th>
                                        <td><Space />{TimeFormat(session.endTime)}</td>
                                    </tr>
                                    <tr>
                                        <th>sessionId</th>
                                        <td><Space />{session.sessionId}</td>
                                    </tr>
                                </>}
                            </table>
                            <button onClick={() => { bookinginit(); }} className="buttonPrimary">Book Tickets</button>
                            <button onClick={() => { selectSeats(); }} className="buttonPrimary">Add Seats</button>
                            {/* </>} */}

                            {seatingPlan && <>
                                <div className='seating__graph__container'>
                                    <div className='header-next'>
                                        <div className='main-page'>
                                            <div>
                                                <div className='seatGraph'>
                                                    <div
                                                        className='mainArea'
                                                        style={{
                                                            width: `${(mainArea.ScreenWidth) * 10}px`,
                                                            // height: `${((100 - mainArea.BoundaryTop) * 10)}px`,
                                                            left: `${mainArea.BoundaryLeft * 10}px`,
                                                            bottom: `0px`,
                                                            backgroundColor: `white`,
                                                        }}>

                                                        {seatingPlan && seatingPlan.map((area, ind) =>
                                                            <div className={`area -` + area.Description} style={{
                                                                // backgroundColor: `${getRandomColor()}`,
                                                                width: `${(area.Width * 10)}px`,
                                                                height: `${area.Height * 10}px`,
                                                                left: `${(area.Left - mainArea.BoundaryLeft) * 10}px`,
                                                                top: `${(area.Top - (mainArea.BoundaryTop)) * 10}px`,
                                                            }}>
                                                                <div className='areaInner'>
                                                                    <div className='seatrow1'>
                                                                        {area.Rows && area.Rows.map((row, k) =>
                                                                            <div className="startSeats" key={k}>
                                                                                {row.Seats && row.Seats.map((seat, l) =>
                                                                                    <span className="" key={l} onClick={() => { seatPrice(area.AreaCategoryCode, area.Rows[0].Seats[0]); }} >
                                                                                        {
                                                                                            seat.isSeat ? <>
                                                                                                <span className={
                                                                                                    seat.seat.Status === '3' ?
                                                                                                        'seat'
                                                                                                        : seat.seat.Status === '1' ?
                                                                                                            'seat red'
                                                                                                            : 'seat grey'} >
                                                                                                    <svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-i4bv87-MuiSvgIcon-root" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="ChairIcon"><path d="M7 11v2h10v-2c0-1.86 1.28-3.41 3-3.86V6c0-1.65-1.35-3-3-3H7C5.35 3 4 4.35 4 6v1.14c1.72.45 3 2 3 3.86z"></path><path d="M21 9c-1.1 0-2 .9-2 2v4H5v-4c0-1.1-.9-2-2-2s-2 .9-2 2v5c0 1.65 1.35 3 3 3v1c0 .55.45 1 1 1s1-.45 1-1v-1h12v1c0 .55.45 1 1 1s1-.45 1-1v-1c1.65 0 3-1.35 3-3v-5c0-1.1-.9-2-2-2z"></path></svg>
                                                                                                    <span className="seatNumber">

                                                                                                    </span>
                                                                                                </span>
                                                                                            </> : <><span className="seat"></span></>
                                                                                        }
                                                                                    </span>
                                                                                )}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>)}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>}


                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                        </div>
                    </div>
                </div>
            </>}
        </div >
    )
}

export default FilmDetails;



