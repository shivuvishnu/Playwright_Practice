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
import { Button, Input } from "reactstrap";

function UsersList() {
    const [usersList, SetUsers] = useState([]);
    const [showFilter, setShowFilter] = useState(false);
    const [userMetaData, setUserMetaData] = useState(null)
    const [aToZ, setAToZ] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [pageDetails, setPageDetails] = useState({ page: 1, limit: 10, sortField: "", sort: "", search: "" })

    const getUsers = () => {
        api.users.listUsers().then((result) => {
            if (result.data && result.data.length > 0) {
                const { data = [] } = result;
                SetUsers(data);
                setUserMetaData(result.pagination);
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
                        <div style={{ maxWidth: "275px" }} className="input-group border rounded">
                            <div className="input-group-prepend">
                                <span className="input-group-text p-2 bg-white border-0" id="basic-addon1">
                                    <img src={SearchIcon} alt="searchIcon" />
                                </span>
                            </div>
                            <input value={searchText} onChange={(e) => setSearchText(e.target.value)} type="text" className="form-control border-0 px-1" placeholder="Search here..." />
                        </div>
                        <div className="d-flex align-items-center">
                            <div>
                                <div className="d-flex align-items-center">
                                    <Input style={{ minWidth: 120 }} type="select">
                                        <option value=""> Pasts 7 days</option>
                                        <option value="premiere">Past 14 days</option>
                                        <option value="screening">Past 21 days</option>
                                        <option value="festival">Past 1 month</option>
                                    </Input>
                                    <Input
                                        type="date"
                                        className="form-control"
                                        style={{ maxWidth: 175 }}
                                        placeholder="Start Date"
                                    />
                                    <span className="mx-2">to</span>
                                    <input
                                        type="date"
                                        className="form-control"
                                        style={{ maxWidth: 175 }}
                                        placeholder="End Date"
                                    />
                                </div>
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
                                                height: "160%",
                                                background: "#fff",
                                                boxShadow: "-2px 0 8px rgba(0,0,0,0.1)",
                                                zIndex: 1000,
                                                transition: "transform 0.3s ease-in-out",
                                                transform: "translateX(0)"
                                            }}
                                        >
                                            <div className="p-3 filter-header">
                                                Filters (1)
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
                                    <th className="px-3 py-2">User ID</th>
                                    <th className="px-3 py-2">User Name</th>
                                    <th className="px-3 py-2">Email</th>
                                    <th className="px-3 py-2">Phone number</th>
                                    <th className="px-3 py-2 text-center">Action</th>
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
                                                <span className="ml-2 page-limits">{(userMetaData?.currentPage - 1) * pageDetails.limit + 1}-{userMetaData?.currentPage * pageDetails.limit} of {userMetaData?.totalUsers}</span>
                                            </div>
                                            {/* Pagination buttons with numbers */}
                                            <div>
                                                {(() => {
                                                    const pages = [];

                                                    // Always show first 2 pages
                                                    pages.push(1);
                                                    if (userMetaData?.totalPages > 1) pages.push(2);

                                                    // Show ... if needed
                                                    if (userMetaData?.currentPage > 4) pages.push("...");

                                                    // Show currentPage-1, currentPage, currentPage+1 if in range
                                                    for (let i = userMetaData?.currentPage - 1; i <= userMetaData?.currentPage + 1; i++) {
                                                        if (i > 2 && i < userMetaData?.totalPages - 1) {
                                                            pages.push(i);
                                                        }
                                                    }

                                                    // Show ... if needed
                                                    if (userMetaData?.currentPage < userMetaData?.totalPages - 3) pages.push("...");

                                                    // Always show last 2 pages
                                                    if (userMetaData?.totalPages > 3) pages.push(userMetaData?.totalPages - 1);
                                                    if (userMetaData?.totalPages > 2) pages.push(userMetaData?.totalPages);

                                                    // Remove duplicates and sort
                                                    const uniquePages = [...new Set(pages)].filter(p => p >= 1 && p <= userMetaData?.totalPages);

                                                    return (
                                                        <div className="d-inline-flex align-items-center">
                                                            <button
                                                                className="btn mr-2 page-button"
                                                                disabled={userMetaData?.currentPage === 1}
                                                                onClick={() => setPageDetails(prev => ({ ...prev, page: prev.page - 1 }))}
                                                            >
                                                                <img src={LeftCaret} alt="left" />
                                                            </button>
                                                            {uniquePages.map((p, idx) =>
                                                                p === "..." ? (
                                                                    <span key={idx} className="mx-1">...</span>
                                                                ) : (
                                                                    <button
                                                                        key={p}
                                                                        className={`btn page-button mx-1 ${userMetaData?.currentPage === p ? "page-button-active" : ""}`}
                                                                        onClick={() => setPageDetails(prev => ({ ...prev, page: p }))}
                                                                        disabled={userMetaData?.currentPage === p}
                                                                    >
                                                                        {p}
                                                                    </button>
                                                                )
                                                            )}
                                                            <button
                                                                className="btn ml-2 page-button"
                                                                disabled={userMetaData?.currentPage === userMetaData?.totalPages}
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