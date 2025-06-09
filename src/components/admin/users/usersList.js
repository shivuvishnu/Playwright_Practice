import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/api";
import RightCaret from "../../../assets/right-caret.svg";
import Download from "../../../assets/download.svg";
import Plus from "../../../assets/plus.svg";
import Filter from "../../../assets/filter.svg";
import SearchIcon from "../../../assets/search.svg";
import Edit from "../../../assets/edit.svg";
import Delete from "../../../assets/delete.svg";
import LeftCaret from "../../../assets/left-caret.svg";
import RightCaretPink from "../../../assets/right-caret-pink.svg";
import ZA from "../../../assets/z-a.svg";
import AZ from "../../../assets/a-z.svg";
import { Button, Input } from "reactstrap";
import CrossIcon from "../../../assets/cross.svg";
import Arrow from "../../../assets/arrow.svg";

function UsersList() {
    const [usersList, SetUsers] = useState([]);
    const [showFilter, setShowFilter] = useState(false);
    const [userMetaData, setUserMetaData] = useState(null)
    const [aToZ, setAToZ] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [selectedCountry, setSelectedCountry] = useState([]);
    const [allCountries, setAllCountries] = useState([]);
    const [pageDetails, setPageDetails] = useState({ page: 1, limit: 10, sortField: "", sort: "", search: "", countries: "" })

    const getUsers = () => {
        api.users.listUsers(pageDetails).then((result) => {
            if (result.data) {
                const { data = [] } = result;
                SetUsers(data);
                setUserMetaData(result.pagination);
                const countries = data.map(user => user.country).filter(Boolean);
                setAllCountries(Array.from(new Set([...allCountries, ...countries])));
            }
        })
    }

    useEffect(() => {
        getUsers();
    }, []);

    useEffect(() => {
        getUsers();
    }, [pageDetails]);

    useEffect(() => {
        if (!showFilter) return;
        const handleClick = (e) => {
            const sidebar = document.querySelector('.filter-sidebar');
            if (sidebar && !sidebar.contains(e.target)) {
                setShowFilter(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [showFilter]);

    const deleteUser = (id) => {
        api.users.deleteUser(id).then((result) => {
            if (result.statusCode === 200) {
                getUsers();
            }
        })
    }

    const handleExport = () => {
        api.users.listUsers({ ...pageDetails, limit: -1 }).then((response) => {
            const data = response.data;
            if (!Array.isArray(data) || data.length === 0) return;

            // Get headers from keys of first object
            const headers = Object.keys(data[0]);
            // Create CSV rows
            const csvRows = [
                headers.join(','), // header row
                ...data.map(row => headers.map(field => {
                    let val = row[field];
                    if (typeof val === 'string') {
                        // Escape quotes
                        val = `"${val.replace(/"/g, '""')}"`;
                    }
                    return val;
                }).join(','))
            ];
            const csvContent = csvRows.join('\r\n');
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'users.csv';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }).catch(error => {
            console.error("Error exporting data:", error);
        });
    }

    return (
        <div>
            <div className="core-page-main">
                <div className="core-page-header">
                    <div className="brd-crums">
                        <span className="back-path">Admin</span>
                        <span className="seperator">
                            <img src={RightCaret} alt="rightCaret" />
                        </span>
                        <Link to="/admin/users" className="current-path">
                            Users
                        </Link>
                    </div>
                    <div className="header-right-items">
                        <Button onClick={handleExport} className="export-data-btn">
                            <img src={Download} alt="download" className="download-icon" />
                            Export Data
                        </Button>
                        <Button onClick={() => window.location.href = `/admin/users/userDetails`} className="create-user-btn">
                            <img src={Plus} alt="download" className="plus-icon" />
                            Create User
                        </Button>
                    </div>
                </div>
                <div className="core-inner">
                    <div className="page-filters">
                        <div style={{ maxWidth: "275px" }} className="input-group border rounded-lg">
                            <div className="input-group-prepend">
                                <span className="input-group-text p-2 bg-white border-0" id="basic-addon1">
                                    <img src={SearchIcon} alt="searchIcon" />
                                </span>
                            </div>
                            <input value={searchText} onChange={(e) => { setSearchText(e.target.value); setPageDetails(prev => ({ ...prev, search: e.target.value })); }} type="text" className="form-control border-0 px-1" placeholder="Search user name here..." />
                        </div>
                        <div className="d-flex align-items-center">
                            <div>
                                {/* <div className="d-flex align-items-center bg-white border-custom rounded-lg">

                                    <Input
                                        type="date"
                                        className="form-control border-0"
                                        style={{ maxWidth: 175 }}
                                        placeholder="Start Date"
                                        value={fromDate}
                                        onChange={(e) => {
                                            setFromDate(e.target.value);
                                        }}
                                        min={new Date().toISOString().split("T")[0]}
                                    />
                                    <span className="mx-2">to</span>
                                    <input
                                        type="date"
                                        className="form-control border-0"
                                        style={{ maxWidth: 175 }}
                                        placeholder="End Date"
                                        value={toDate}
                                        onChange={(e) => {
                                            setToDate(e.target.value);
                                        }}
                                        min={new Date().toISOString().split("T")[0]}
                                    />
                                </div> */}
                            </div>
                            <div className="ml-3">
                                <button
                                    className="btn d-flex align-items-center"
                                    style={{ background: "#fff", color: "#333", border: "1px solid #ced4da" }}
                                    type="button"
                                    onClick={() => setShowFilter(true)}
                                >
                                    <img src={Filter} alt="filter" className="mr-2" />
                                    Filter
                                </button>
                                {showFilter && (
                                    <div className="filter-sidebar-overlay">
                                        <div
                                            className="filter-sidebar"
                                            style={{
                                                position: "fixed",
                                                top: 0,
                                                right: 0,
                                                width: "300px",
                                                height: "100%",
                                                background: "#fff",
                                                boxShadow: "-2px 0 8px rgba(0,0,0,0.1)",
                                                zIndex: 1000,
                                                transition: "transform 0.3s ease-in-out",
                                                transform: "translateX(0)",
                                                display: "flex",
                                                flexDirection: "column",
                                                justifyContent: "space-between"
                                            }}
                                        >
                                            <div>
                                                <div className="p-3 filter-header">
                                                    Filters (1)
                                                </div>
                                                <div className="p-3 rating-filter border-bottom">
                                                    {selectedCountry.length > 0 && (<div className="rating-filter">Country</div>)}
                                                    <div className="d-flex align-items-center mb-2 flex-wrap">
                                                        {selectedCountry.map((rating, index) => (
                                                            <div key={index} className="rating-tag mb-2">
                                                                {rating} <img onClick={() => setSelectedCountry(selectedCountry.filter(r => r !== rating))} style={{ cursor: "pointer" }} src={CrossIcon} alt="crossIcon" />
                                                            </div>
                                                        ))}
                                                    </div>


                                                </div>
                                                <div className="accordion" id="filterAccordion">
                                                    <div className="card border-0">
                                                        <div className="card-header p-0 border-0" id="headingRating">
                                                            <button
                                                                className="btn w-100 d-flex justify-content-between align-items-center accordion-btn"
                                                                type="button"
                                                                data-toggle="collapse"
                                                                data-target="#collapseRating"
                                                                aria-expanded="true"
                                                                aria-controls="collapseRating"
                                                                style={{ textDecoration: "none", color: "#333", padding: "12px 16px" }}
                                                            >
                                                                Rating
                                                                <div className="selected-options">
                                                                    ({selectedCountry.length})
                                                                    <img src={Arrow} alt="Arrow" className="ml-2" />
                                                                </div>
                                                            </button>
                                                        </div>
                                                        <div
                                                            id="collapseRating"
                                                            className="collapse show"
                                                            aria-labelledby="headingRating"
                                                            data-parent="#filterAccordion"
                                                        >
                                                            <div className="card-body">
                                                                <div className="row row-cols-2">
                                                                    {allCountries.map((country, index) => (
                                                                        <div className="col" key={index}>
                                                                            <div className="form-check">
                                                                                <input
                                                                                    checked={selectedCountry.includes(country)}
                                                                                    className="form-check-input"
                                                                                    type="checkbox"
                                                                                    id={`country-${country}`}
                                                                                    onChange={() => {
                                                                                        if (selectedCountry.includes(country)) {
                                                                                            setSelectedCountry(selectedCountry.filter(r => r !== country));
                                                                                        } else {
                                                                                            setSelectedCountry([...selectedCountry, country]);
                                                                                        }
                                                                                    }}
                                                                                />
                                                                                <label className="form-check-label" htmlFor={`country-${country}`}>
                                                                                    {country}
                                                                                </label>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                <div onClick={() => setSelectedCountry([])} className="clear">
                                                                    Clear
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="filter-header p-3 d-flex justify-content-end">
                                                <Button className="create-user-btn w-50" onClick={() => {
                                                    setPageDetails(prev => ({ ...prev, countries: selectedCountry.join(","), page: 1 }));
                                                    console.log (pageDetails, selectedCountry);
                                                    setShowFilter(false);
                                                }}>
                                                    Apply Filters
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div>
                        <table className="w-100">
                            <thead className="text-white font-normal" style={{ backgroundColor: "#A67D54" }}>
                                <tr>
                                    <th style={{ width: "300px" }} className="px-3 py-2">User ID</th>
                                    <th className="px-3 py-2">User Name
                                        {aToZ ?
                                            <img src={AZ} alt="sort" className="ml-2" style={{ cursor: "pointer" }} onClick={() => {
                                                setPageDetails(prev => ({ ...prev, sortField: "name", sort: "asc" }));
                                                setAToZ(false)
                                            }} /> :
                                            <img src={ZA} alt="sort" className="ml-2" style={{ cursor: "pointer" }} onClick={() => {
                                                setPageDetails(prev => ({ ...prev, sortField: "name", sort: "desc" }));
                                                setAToZ(true)
                                            }} />}
                                    </th>
                                    <th style={{ width: "300px" }} className="px-3 py-2">Email</th>
                                    <th style={{ width: "200px" }} className="px-3 py-2">Phone number</th>
                                    <th style={{ width: "150px" }} className="px-3 py-2 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usersList.map((ele, i) => (
                                    <tr className={i % 2 === 0 ? "even-row" : "odd-row"} key={i}>
                                        <td className="px-3 py-2">{ele._id}</td>
                                        <td className="px-3 py-2">{ele.name}</td>
                                        <td className="px-3 py-2">{ele.email}</td>
                                        <td className="px-3 py-2">{ele.phoneNo}</td>
                                        <td className="d-flex px-3 py-2 justify-content-center">
                                            <Link to={`/admin/users/userDetails/${ele._id}`}>
                                                <img src={Edit} alt="Edit" />
                                            </Link>
                                            <div className="ml-2" style={{ cursor: "pointer" }} onClick={() => deleteUser(ele._id)}>
                                                <img src={Delete} alt="Delete" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                <tr className="bg-white">
                                    <td colSpan="5">
                                        <div className="d-flex justify-content-between align-items-center py-2 px-3">
                                            {/* Entries per page dropdown */}
                                            <div className="d-flex align-items-center">
                                                <span className="mr-2 page-limits">Showing:</span>
                                                <select
                                                    value={pageDetails.limit}
                                                    onChange={e => setPageDetails(prev => ({ ...prev, limit: Number(e.target.value), page: 1 }))}
                                                    className="form-control"
                                                    style={{ width: 70, display: "inline-block" }}
                                                >
                                                    <option value={10}>10</option>
                                                    <option value={15}>15</option>
                                                    <option value={25}>25</option>
                                                    <option value={50}>50</option>
                                                </select>
                                                <span className="ml-2 page-limits">
                                                    {userMetaData
                                                        ? `${(userMetaData.currentPage - 1) * pageDetails.limit + 1}-${Math.min(userMetaData.currentPage * pageDetails.limit, userMetaData.totalUsers)} of ${userMetaData.totalUsers}`
                                                        : ""}
                                                </span>
                                            </div>
                                            {/* Pagination buttons with numbers */}
                                            <div>
                                                {(() => {
                                                    const pages = [];
                                                    const totalPages = userMetaData?.totalPages || 1;
                                                    const currentPage = userMetaData?.currentPage || 1;

                                                    const firstPage = 1;
                                                    const lastPage = totalPages;

                                                    let start = Math.max(currentPage - 1, 2); // after firstPage
                                                    let end = Math.min(currentPage + 1, totalPages - 1); // before lastPage

                                                    // Edge correction for first/last pages
                                                    if (currentPage <= 3) {
                                                        start = 2;
                                                        end = Math.min(4, totalPages - 1);
                                                    } else if (currentPage >= totalPages - 2) {
                                                        start = Math.max(totalPages - 3, 2);
                                                        end = totalPages - 1;
                                                    }

                                                    // Always show first page
                                                    pages.push(firstPage);

                                                    // Ellipsis if needed
                                                    if (start > 2) pages.push("...");

                                                    // Middle pages
                                                    for (let i = start; i <= end; i++) {
                                                        if (i !== firstPage && i !== lastPage) pages.push(i);
                                                    }

                                                    // Ellipsis if needed
                                                    if (end < totalPages - 1) pages.push("...");

                                                    // Always show last page (if >1)
                                                    if (lastPage !== firstPage) pages.push(lastPage);

                                                    return (
                                                        <div className="d-inline-flex align-items-center">
                                                            <button
                                                                className="btn mr-2 page-button"
                                                                disabled={currentPage === 1}
                                                                onClick={() => setPageDetails(prev => ({ ...prev, page: prev.page - 1 }))}
                                                            >
                                                                <img src={LeftCaret} alt="left" />
                                                            </button>

                                                            {pages.map((p, idx) =>
                                                                p === "..." ? (
                                                                    <span key={`dots-${idx}`} className="mx-1">...</span>
                                                                ) : (
                                                                    <button
                                                                        key={`page-${p}`}
                                                                        className={`btn page-button mx-1 ${currentPage === p ? "page-button-active" : ""}`}
                                                                        onClick={() => setPageDetails(prev => ({ ...prev, page: p }))}
                                                                        disabled={currentPage === p}
                                                                    >
                                                                        {p}
                                                                    </button>
                                                                )
                                                            )}

                                                            <button
                                                                className="btn ml-2 page-button"
                                                                disabled={currentPage === totalPages}
                                                                onClick={() => setPageDetails(prev => ({ ...prev, page: prev.page + 1 }))}
                                                            >
                                                                <img src={RightCaretPink} alt="right" />
                                                            </button>
                                                        </div>
                                                    );
                                                })()}
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UsersList;