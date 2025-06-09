import React, { useEffect, useState, useRef } from 'react';
import api from '../../../api/api';
import { Link, useParams } from "react-router-dom";
import { Input } from "reactstrap";
import { history } from "../../../../src/index";
import "./../films/film.css";
import RightCaret from "../../../assets/right-caret.svg";
import UploadPicture from "../../../assets/uploadPicture.png";
import Upload from "../../../assets/upload.svg";
import { Toast, ToastBody } from 'reactstrap';

function UserDetails() {
    let { userId } = useParams();
    const [userProfile, setProfilePic] = useState("");
    const [imageData, saveFormData] = useState();
    const [formState, setFormState] = useState({ name: "", email: "", phoneNo: "", gender: "", address: "", password: "" });
    const [show, setShow] = useState(false);
    const fileInputRef = useRef(null);

    const getUserDetails = (userId) => {
        console.log("----dddd----", userId);
        api.users.userDetails(userId).then((result) => {
            if (result.data && result.data.masterData != null) {
                setFormState({
                    name: result.data.masterData.name,
                    email: result.data.masterData.email,
                    phoneNo: result.data.masterData.phoneNo,
                    gender: result.data.masterData.gender,
                    address: result.data.masterData.address,
                    password: result.data.masterData.password
                });
                setProfilePic(`http://localhost:3200/images/user-profile-${userId}.jpg`)
            }
        })
    }

    const saveUserDetails = () => {
        const { name, email, gender, phoneNo, address, password } = formState;
        if (userId) {
            let body = {
                name: name,
                email: email,
                gender: gender,
                country: "India",
                phoneNo: phoneNo,
                address: address,
                password: password,
                userId: userId
            }
            api.users.updateUser(body).then((res) => {
                console.log(res);
                if (res.statusCode == 200) {
                    showToast();
                }
            })

        } else {
            let body = {
                name: name,
                email: email,
                gender: gender,
                country: 'India',
                phoneNo: phoneNo,
                address: address,
                password: password
            }
            api.users.createUser(body).then((res) => {
                if (res.statusCode == 200) {
                    api.users.uploadProfile(res.data._id, imageData).then((res) => {
                        if (res.statusCode == 200) {
                            showToast();
                        }
                    });
                }
            })
        }
    }

    const uploadProfile = (userId, formData) => {
        if (userId) {
            api.users.uploadProfile(userId, formData).then((res) => {
                console.log(res)
            });
        } else {
            saveFormData(formData);
        }
    }

    const handleClick = () => {
        fileInputRef.current.click();
    };

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setFormState(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const showToast = () => {
        setShow(true);
        setTimeout(() => setShow(false), 3000);
    };

    useEffect(() => {
        if (userId) {
            getUserDetails(userId);
        }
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
                        User saved successfully!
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
                        <span className="current-path">Users</span>
                        <span className="seperator">
                            <img src={RightCaret} alt="rightCaret" />
                        </span>
                        <span className="current-path">Create User</span>
                    </div>
                </div>
                <div className='core-inner'>
                    <div style={{ marginBottom: "20px", fontWeight: 600 }} className="page-heading">User Details</div>
                    <div className='d-flex'>
                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        const formData = new FormData();
                                        formData.append("profileImage", file, file.name);
                                        uploadProfile(userId, formData);
                                        setProfilePic(URL.createObjectURL(file));
                                    }
                                }}
                            />
                            <div className="col mb-4">
                                <div className="input-labels">User Photo</div>
                                <div onClick={handleClick} className='d-flex flex-column justify-content-center align-items-center' style={{
                                    backgroundColor: "#FFFFFF", padding: "10px", borderRadius: "8px",
                                    border: "1px dashed #E0E2E7", width: "400px", height: "400px", cursor: "pointer"
                                }}>
                                    <img src={UploadPicture} style={{ width: "150px", marginBottom: "24px" }} alt='profile' />
                                    <div className='upload-btn'>
                                        <img src={Upload} alt="Upload" className='mr-2' />
                                        Upload Photo
                                    </div>
                                    <div className='image-note'>
                                        JPEG or PNG, Max size 100 kb
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='row row-cols-1 row-cols-lg-2 mb-4'>
                                <div className="col mb-4">
                                    <div className="input-labels">Name</div>
                                    <Input onChange={onChangeHandler} value={formState.name} id="name" name="name" className="form-control" placeholder="Enter Name" />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Email ID</div>
                                    <Input onChange={onChangeHandler} value={formState.email} id="email" name="email" className="form-control" placeholder="Enter Email ID" />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Phone Number</div>
                                    <Input onChange={onChangeHandler} value={formState.phoneNo} id="phoneNo" name="phoneNo" className="form-control" placeholder="Enter Number" />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Gender</div>
                                    <Input onChange={onChangeHandler} name='gender' value={formState.gender} type="select">
                                        <option value=""> Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </Input>
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Address</div>
                                    <Input onChange={onChangeHandler} value={formState.address} id="address" name="address" className="form-control" placeholder="Select" />
                                </div>
                                <div className="col mb-4">
                                    <div className="input-labels">Password</div>
                                    <Input onChange={onChangeHandler} value={formState.password} id="password" name="password" className="form-control" placeholder="Enter password" type="password" />
                                </div>
                            </div>
                            <div className='mt-3 d-flex justify-content-end'>
                                {userId ? <button onClick={saveUserDetails} style={{ textTransform: 'none' }} className="buttonPrimary">Update</button> : <button onClick={saveUserDetails} className="buttonPrimary" style={{ textTransform: 'none' }} >Save</button>}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserDetails;
