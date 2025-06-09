export default {
    baseUrl: 'http://localhost:8181/api',
    adminLogin: '/adminLogin',
    payu: 'https://test.payu.in/_payment',
    
    
    // Films
    listFIlms: (pageDetails) => `/listFIlms?page=${pageDetails.page}&limit=${pageDetails.limit}&sortField=${pageDetails.sortField}&sort=${pageDetails.sort}&title=${pageDetails.search}&rating=${encodeURIComponent(pageDetails.ratings)}&fromDate=${pageDetails.fromDate}&toDate=${pageDetails.toDate}`,
    filmDetails: `/filmdetails`,
    uploadposter: (filmID) => `/uploadPoster/${filmID}`,
    updatefilmDetails: '/updatefilmDetails',
    listFilmsEndUser: '/listFilmsEndUser',
    getFilmSessions: '/getFilmSession',

    // Bookings
    bookinginit: '/bookinginit',
    addSeats: '/addSeatsGetBestView',
    bookSeats: '/bookSeats',
    getSeatlayout: '/getSeatlayout',
    getPriceForArea: '/getPriceForArea',
    procedeAddSeats: '/procedeAddSeats',

    // Users    
    listUsers: (pageDetails) => `/listUsers?page=${pageDetails.page}&limit=${pageDetails.limit}&sortField=${pageDetails.sortField}&sort=${pageDetails.sort}&search=${pageDetails.search}`,
    createUser: '/createUser',
    userDetails: (userId) => `/userDetails/${userId}`,
    deleteUser: (userId) => `/deleteUser/${userId}`,
    uploadProfile: (userId) => `/uploadProfile/${userId}`,
    updateUser: '/updateUser',

    // payment: '/payment'
    JIoPaymentInit: '/JIoPaymentInit',
    jioPay: 'https://pp-checkout.jiopay.com:8443'
}