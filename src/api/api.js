import axios from "axios";
import routes from "./apiRoutes";
import { Link, useHistory } from "react-router-dom";
import { history } from "../../src/index";
var httpInstance = axios.create({ baseURL: routes.baseUrl });



// Intercepter for every request appending headers here
httpInstance.interceptors.request.use(
    (config) => {
        config.headers["Content-Type"] = 'application/json';
        config.headers["acesstoken"] = localStorage.getItem("AObj") || "null";
        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
);

// Add a response interceptor
httpInstance.interceptors.response.use((response) => {
    if (response.data) {
        return { ...response.data, ...{ status: true } };
    } else {
        return null;
    }
}, (error) => {
    if (error.response.data.statusCode == 401) {
        history.push("/admin/login");
    }
    return Promise.resolve({ data: null, status: false });
});

const requests = {
    get: (url) => httpInstance.get(url),
    post: (url, body) => httpInstance.post(url, body),
};

// const payment = {
//     // payment: (body) => requests.post(routes.payment, body),
// }

const users = {
    adminLogin: (body) => requests.post(routes.adminLogin, body),
    listUsers: (pageDetails) => requests.get(routes.listUsers(pageDetails)),
    createUser: (body) => requests.post(routes.createUser, body),
    userDetails: (userId) => requests.post(routes.userDetails(userId)),
    updateUser: (body) => requests.post(routes.updateUser, body),
    deleteUser: (userId) => requests.post(routes.deleteUser(userId)),
    uploadProfile: (userId, Picbody) => requests.post(routes.uploadProfile(userId), Picbody),
}
const payments = {
    payuPayment: (body) => requests.post(routes.payu, body) ,
    JIoPaymentInit: (body) => requests.post(routes.JIoPaymentInit, body),
    jioPay: (body) => requests.post(routes.jioPay, body)
}

const films = {
    listFIlms: (pageDetails) => requests.get(routes.listFIlms(pageDetails)),
    filmDetails: (body) => requests.post(routes.filmDetails, body),
    uploadposter: (id, Picbody) => requests.post(routes.uploadposter(id), Picbody),
    updatefilmDetails: (body) => requests.post(routes.updatefilmDetails, body),
    listFilmsEndUser: (body) => requests.post(routes.listFilmsEndUser, body),
    getFilmSessions: (body) => requests.post(routes.getFilmSessions, body),
    getShowDetails: (body) => requests.post(routes.getShowDetails, body),
}

const Bookings = {
    bookinginit: (body) => requests.post(routes.bookinginit, body),
    addSeats: (body) => requests.post(routes.addSeats, body),
    bookSeats: (body) => requests.post(routes.bookSeats, body),
    getSeatlayout: (body) => requests.post(routes.getSeatlayout, body),
    getPriceForArea: (body) => requests.post(routes.getPriceForArea, body),
    procedeAddSeats: (body) => requests.post(routes.procedeAddSeats, body)
}

var clevertap = { event: [], onUserLogin: [] }

const eventTrack = {

    trackEvent(eventName, eventObject){
        console.log("=========here---------",eventName, eventObject);
        return clevertap.event.push(eventName, eventObject);
    }
}

export default {
    users,
    films,
    Bookings,
    payments,
    eventTrack
}