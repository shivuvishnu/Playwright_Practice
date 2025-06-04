import React, { useEffect, useState } from 'react';
import api from '../../../api/api';
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { Input } from "reactstrap";
import { history } from "../../../../src/index";
import "./../films/film.css";
import RightCaret from "../../../assets/right-caret.svg";
import UploadPicture from "../../../assets/uploadPicture.png";

function UserDetails() {
    let { userId } = useParams();
    const { register, handleSubmit, setValue } = useForm();
    const [userProfile, setProfilePic] = useState();
    const [imageData, saveFormData] = useState();
    const [formState, setFormState] = useState({name: "", email: "", phoneNo: "", gender: "", address: "", password: ""});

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

    const saveUserDetails = (data) => {
        if (userId) {
            let body = {
                name: data.name,
                email: data.email,
                gender: data.gender,
                country: data.country,
                phoneNo: data.phoneNo,
                address: data.address,
                password: data.password,
                userId: userId
            }
            api.users.updateUser(body).then((res) => {
                console.log(res);
                if (res.statusCode == 200) {
                    history.push("/admin/users");
                }
            })

        } else {
            let body = {
                name: data.name,
                email: data.email,
                gender: data.gender,
                country: data.country,
                phoneNo: data.phoneNo,
                address: data.address,
                password: data.password
            }
            api.users.createUser(body).then((res) => {
                if (res.statusCode == 200) {
                    api.users.uploadProfile(res.data._id, imageData).then((res) => {
                        if (res.statusCode == 200) {
                            history.push("/admin/users");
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

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setFormState(prev => ({
            ...prev,
            [name]: value
        }));
    };

    useEffect(() => {
        if (userId) {
            getUserDetails(userId);
        }
    }, []);

    return (
        <div>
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
                            <div className="col mb-4">
                                <div className="input-labels">Email ID</div>
                                <div className='d-flex flex-column justify-content-center align-items-center' style={{
                                    backgroundColor: "#FFFFFF", padding: "10px", borderRadius: "4px", width: "400px", height: "400px"
                                }}>
                                    <img src={UploadPicture} style={{ width: "150px" }} alt='profile' />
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
                                    <Input onChange={onChangeHandler} value={formState.password} id="password" name="password" className="form-control" placeholder="Enter password" type="password"/>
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
