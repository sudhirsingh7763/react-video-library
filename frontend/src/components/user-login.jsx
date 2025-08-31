import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useFormik } from "formik";
import { useState, useEffect } from "react";
import { useCookies } from "react-cookie";

export function UserLogin() {
  let navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [userError, setUserError] = useState("");
  const [cookies, setCookie, removeCookie] = useCookies(["userName"]);

  const formik = useFormik({
    initialValues: {
      UserId: "",
      Password: "",
    },
    onSubmit: (values) => {
      console.log(values);
      console.log(values.UserId)
      const user = users.find((item) => item.UserId === values.UserId);
      if (!user) {
        setUserError("Please enter valid User Id");
      } else if (user.Password === values.Password) {
        setCookie("userName", user.UserName);
        navigate("/userdashboard");
      } else {
        setUserError("Invalid credentials");
      }
    },
  });

  useEffect(() => {
    axios.get("http://127.0.0.1:2200/users").then((response) => {
      setUsers(response.data);
      console.log(response,"response in login")
    });
  }, []);

  return (
    <div>
      <h3>User Login</h3>
      <form onSubmit={formik.handleSubmit}>
        <dl>
          <dt>User Id</dt>
          <dd>
            <input
              type="text"
              value={formik.values.UserId}
              name="UserId"
              onChange={formik.handleChange}
            />
          </dd>
          <dt>Password</dt>
          <dd>
            <input
              type="password"
              value={formik.values.Password}
              name="Password"
              onChange={formik.handleChange}
            />
          </dd>
        </dl>
        <button type="submit" className="btn btn-warning">
          Login
        </button>
        <Link to="/uregister" className="btn btn-success ms-2">
          New User ?
        </Link>
        <p className="h4 text-danger">{userError}</p>
      </form>
    </div>
  );
}
