import { Link, useHistory } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Input } from "reactstrap";
import "./login.css";
import API from "../../../api/api";
import { useEffect, useState } from "react";
import { updateUserData, userData } from '../../../common/data.js'

function Login({ match }) {
    const [loginFailed, setLoginFailed] = useState(false);
    const history = useHistory();
    const { register, handleSubmit, errors, control, setValue } = useForm({
        mode: "onChange",
        reValidateMode: "onChange",
    });
    const loginAction = (data) => {
        API.users.adminLogin(data).then((res) => {
            if ((res.statusCode == 200) && (res?.data?.loggedin)) {
                setLoginFailed(false);
                localStorage.setItem('AObj', res.data._id);
                updateUserData(res.data);
                history.push("/admin/films");
            } else {
                setLoginFailed(true);
            }
        }).catch((err) => {
            setLoginFailed(true);
        });
    }

    const payment = (data) => {
        console.log("=datadatadata======", data);
        API.payments.payuPayment(data).then((res) => {
            console.log("=======", res);
        })
    }

    useEffect(() => {
        if (userData) {
            history.push("/admin/films");
        } else {
            if (!localStorage.getItem("Aboj")) {
                // call the api
            }
        }
    }, []);
    return (
        <div className="LoginParent">
            <div className="login">
                <form onSubmit={handleSubmit(loginAction)}>
                    <div className="text-center"><h5>Admin Login <br /><br /></h5></div>
                    <label>Username</label>
                    <Input type="text"
                        className="form-control"
                        name="username"
                        innerRef={register({ required: true })}
                        id="username"
                        placeholder={"Enter username"} />
                    <br />
                    <label>Password</label>
                    <Input type="password"
                        className="form-control"
                        name="password"
                        innerRef={register({ required: true })}
                        id="password"
                        placeholder={"Enter password"} />
                    <br />
                    <button className="buttonPrimary" type="submit">
                        {/* <Link to={`${match.url}/films`}>Login</Link> */} Login
                    </button>
                    <br />
                    {(loginFailed && <span className="error-msg">Login Failed, Please check username and password</span>)}
                </form>

            </div>
        </div>
    )
}

export default Login;