import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Formik, useFormik } from "formik";
import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useCookies } from "react-cookie";

export function AdminLogin(){

  let navigate = useNavigate();
  const [users, setUsers] = useState([{ UserId: '', Password: '' }]);
  const [userError, setUserError] = useState('');
  const [cookies,setCookie,removeCookies]= useCookies('adminName');
  const formik = useFormik({
    initialValues: {
      UserId: '',
      Password: ''
    },
    onSubmit: (values) => {
      console.log(values)
      var  user = users.find(item => item.UserId===values.UserId);
      //const user = users.find(item => item.UserId.trim().toLowerCase() === values.UserId.trim().toLowerCase());

      if (!user){
        setUserError("Please enter valid  User Id")
      }else if (user.Password===values.Password) {
        setCookie("adminName", user.UserId);
        navigate("/admindashboard");
      } else {
        setUserError("Invalid credentials");
      }

    }
  })

  useEffect(() => {
    axios.get('http://127.0.0.1:2200/admin')
      .then((response) => {
        setUsers(response.data);
      })
  }, []);



    return(
        <div>
          <form onSubmit={formik.handleSubmit}>
             <dl>
               <dt>Admin Id </dt>
               <dd><input type="text" onChange={formik.handleChange} name="UserId" /></dd>
                <dt>Password</dt>
                <dd><input type="Password" onChange={formik.handleChange} name="Password" /></dd>
             </dl>
              <button type="submit" className="btn btn-primary">Login </button>
               <p className="h3 text-danger">{userError}</p>
          </form>

        </div>
    )
}