import React, { useEffect, useState } from 'react';
import api from '../../../api/api';
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { Input } from "reactstrap";
import { history } from "../../../../src/index";
import "./../films/film.css";

function UserDetails() {
    let { userId } = useParams();
    const { register, handleSubmit, setValue } = useForm();
    const [userProfile, setProfilePic] = useState();
    const [imageData, saveFormData] = useState();

    const getUserDetails = (userId) => {
        console.log("----dddd----", userId);
        api.users.userDetails(userId).then((result) => {
            if (result.data && result.data.masterData != null) {
                setValue('name', result.data.masterData.name);
                setValue('email', result.data.masterData.email);
                setValue('gender', result.data.masterData.gender);
                setValue('country', result.data.masterData.country);
                setValue('phoneNo', result.data.masterData.phoneNo);
                setValue('address', result.data.masterData.address);
                setValue('password', result.data.masterData.password);
                setProfilePic(`http://localhost:3200/images/user-profile-${userId}.jpg`)
            }
        })
    }

    const saveLocalDetails = (data) => {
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
                        <Link to="/admin"><span className="back-path">Admin</span></Link>
                        <span className="seperator">/</span>
                        <Link to="/admin/users"><span className="back-path">Users</span></Link>
                        <span className="seperator">/</span>
                        <span className="current-path">User Details</span>
                    </div>
                    <div className="header-right-items">
                        {userId ? <button type="submit" form="updateUserData" className="buttonPrimary">Update</button> : <button type="submit" form="updateUserData" className="buttonPrimary" >Save</button>}
                    </div>
                </div>
             <form onSubmit={handleSubmit(saveLocalDetails)} id="updateUserData" >


                    <div className="Film-details">
                        <div className="FilmPicture">
                            <input type="file"
                                // hidden
                                name="profileImage"
                                id="profileImage"
                                accept={"image/*"}
                                onChange={(d) => {
                                    if (d.target.files.length > 0 && d.target.files[0] != null) {
                                        const formData = new FormData();
                                        formData.append("profileImage", d.target.files[0], d.target.files[0]);

                                        uploadProfile(userId, formData)
                                    }
                                    setProfilePic(URL.createObjectURL(d.target.files[0]));
                                }}
                            />
                            <label htmlFor="posterImage">
                                <img src={userProfile} />
                            </label>
                        </div>

                        <div className="Filminputs">
                            <div className="formelement">
                                <label>Name</label>
                                <Input className="form-control" innerRef={register({ required: true })} name="name" id="name" />
                            </div>
                            <div className="formelement">
                                <label>Email</label>
                                <Input className="form-control" innerRef={register({ required: true })} name="email" id="email" />
                            </div>
                            <div className="formelement">
                                <label>Gender</label><br />
                                <Input style={{ marginLeft: "2px" }} type="radio" id="male" innerRef={register({ required: true })} value="male" name="gender" /><label className="formelement">Male</label><br />
                                <Input style={{ marginLeft: "2px" }} type="radio" id="female" innerRef={register({ required: true })} value="female" name="gender" /><label className="formelement">Female</label>
                            </div>
                            <div className="formelement">
                                <label>Country</label>
                                <Input className="form-control" innerRef={register({ required: true })} name="country" id="country" />
                            </div>
                            <div className="formelement">
                                <label>Phone Number</label>
                                <Input type="number" className="form-control" innerRef={register({ required: true })} name="phoneNo" id="phoneNo" />
                            </div>
                            <div className="formelement">
                                <label>Address</label>
                                <Input type="text" className="form-control" innerRef={register({ required: true })} name="address" id="address" />
                            </div>
                            <div className="formelement">
                                <label>Password</label>
                                <Input type="password" className="form-control" innerRef={register({ required: true })} name="password" id="password" />
                            </div>
                        </div>
                    </div>
                    <div className="pt-2">
                    </div>
                </form>

                {/* <form name="payment" method="POST" action="https://pp-checkout.jiopay.com:8443" enctype="application/x-www-form-urlencoded">
                <input  name="mid" value="100001000218112" />
                    <input name="appidtoken" value="z1l1lsLVftzrXdNmhH4mmXKQBnvMUFRCa0Hw6p+dUx/EWyrkGGbEeXgGSDphSxJwkhjXTbyq7io+JWzperrTYUjfAQyYXqORexCb5bM7LSKVpSWoZ6TTqFVLXCKUy9GXQDV/zCThKDLe5iabTvJRuqRmrI3CH00nze56JTHhng1tq37Y/5YPYBV23iTYUAFkd2f5GQnPUDf3F0Ix4WxWiCbJExqNg45dLo8voDag+RbveGaWtUMqVLD4auH5TMR+YEGB3qgB0/H6a2Orsa0pvSkD0lVtER7JgCtQQqCXlvS1H109IrURYrrRQDGYedrhOiTdDFg0GjbaVcojx+5/hdo6ftRCK9TluJr7E7jfppplVeABK4UgwM4BLS/awlniYnWDHQFWxC1bzUzixCYylSVTy+veZXpIdZ1bfwjO116d1ziN7vE82eoo02DEmlaNyNaPkciax53h+bR7HST3H4pzPdRt2DDLuKW//8yCqxMpEougR3H9eJdtbHFjNObHQkGV+iCTW74nIFihyTVJuYyHwremRqgc0KuOkaXOlJvkJmIyZvRcIrhJeHJnq8V41LEmHi45ook91l+ET75AFrhDn9RMXSv8HY9VoLlCSxamiF/tdW8GdrgvKQ2M/bSW1I08DH4WOJI7wkFPFqdKaTlXAZEew+wYzBGmb2Fs4Me7aXWoICh3UX5gz6nJ2cA7hp3Be3wAnvq7Jrv4IrhILLJ8YyLBzobJhHTzjpVfEhqPiiN7krfWNseFDWhb6BvQ7FkeIHNM+Bl8vNK7U6pKmBnCWRNdHML3laHzuSOSS7SiyWbA7OPOB4rWfhdD4IgYIJ1FJJEsaolWUliX//Ft4pqs9XxOu0aX7eX0viCO6GxijhJVS2Vgm6r8PGyIDjGkQZ+4tA/yhrSnNTlG4cwRACiDYlKQR0G2wAFA5ffN4u9YBEPPR6dVhNlDV3PRuyqwP+WZExQKpXBJEpzhUa4QIaqaINR3ijbsSnOUJS4FVutPraQRSQSZpJwxMFsIFKcxF1Rw5Ese+a/Jyb7g8nytpJ9AXgMPkalQh2pxwaBdqTX0DQXpOuhtYmbqTg9XUy5lLr9IscNfkumZ0CAooy/B2w==" />
                     <input  name="appaccesstoken" value="0bd9ed6c-67bb-42ed-8fa9-d418e5225a5eAPPACCESS" />
                      <input  name="intentid" value="10202107062025713000" />
                    <input type="submit" value="Jio Pay" />
                </form> */}


                {/* <form onSubmit={handleSubmit(checkPayment)} id="updateUserData">
                    <Input type="text" innerRef={register({ required: true })} name="firstname" id="firstname" value="nandini" />
                    <Input type="text" innerRef={register({ required: true })} name="lastname" id="lastname" value="mandloi" />
                    <Input type="number" innerRef={register({ required: true })} name="phone" id="phone" value="9179582453" />
                    <Input type="text" innerRef={register({ required: true })} name="email" id="email" value="nandini.gurjar@evolutionco.com"/>
                    <Input type="text" innerRef={register({ required: true })} name="amount" id="amount" value="10000" />
                    <Input type="text" innerRef={register({ required: true })} name="productinfo" id="productinfo" value="rttttt345ert" />
                    <Input type="text" innerRef={register({ required: true })} name="surl" id="surl" value="http:localhost:8080/payment/success" />
                    <Input type="text" innerRef={register({ required: true })} name="furl" id="furl" value="http:localhost:8080/payment/failure" />
                    <Input type="text" innerRef={register({ required: true })} name="txnid" id="txnid" value="324234234" />
                    <input type="submit" value="submit" form="updateUserData" />
                </form> */}
{/* 

                <form action='https://test.payu.in/_payment' method='post'>
                    <input name="firstname" value="Ankit" />
                    <input name="lastname" value="Verma" />
                    <input name="surl" value="http://localhost:3000/admin/users/userDetails?value=success" />
                    <input name="phone" value="9843176540" />
                    <input name="key" value="2EIPnm" />
                    <input name="hash" value="51d0b3c51cac4fb53e2d3b5804497e12611043a6594a6208d96137d37b4c29d8486a379c7a0b373fe566fe886a03028b2d69b51ce1e010b87cc3126572a6133a" />
                    <input name="curl" value="http://localhost:3000/admin/users/userDetails?value=error" />
                    <input name="furl" value="http://localhost:3000/admin/users/userDetails?value=unknown" />
                    <input name="txnid" value="fd3e84yyuh" />
                    <input name="productinfo" value="tshirt100" />
                    <input name="amount" value="10.00" />
                    <input name="email" value="ankitverma@gmail.com" />
                    <input type="submit" value="submit" />
                </form> */}

            </div>
        </div>
    )
}

export default UserDetails;
