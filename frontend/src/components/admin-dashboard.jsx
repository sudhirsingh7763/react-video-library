import { useCookies } from "react-cookie";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate,Link } from "react-router-dom";
//import { Link, useNavigate } from "react-router-dom";


export function AdminDashBoard(){

    const [cookies,setCookie,removeCookie]= useCookies('adminName');
    const [videos,setVideos]=useState([{VideoId:0,Title:'',Url:'',Comments:'',Likes:0,Category_Id:0}]);
    let navigate=useNavigate();

    function LoadVideos(){
        axios.get('http://127.0.0.1:2200/videos')
        .then(response=>{
            setVideos(response.data);
        })
    }

   useEffect(()=>{
    LoadVideos();
     if(cookies['adminName']===undefined){
        navigate('/adminlogin');
     }else{
        LoadVideos();
     }

   },[]);



    return(
        <div>
            <h3> {cookies['adminName']} Admin Dashboard</h3>
            <div className="mb-4">
              <Link to="/addvideo" className="btn btn-primary">New Video</Link>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Preview </th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        videos.map(video=>
                            <tr key={video.VideoId}>
                               <td width="200">{video.Title}</td>
                               <td>
                                <iframe src={video.Url} width="400" height="150"></iframe>
                               </td>
                               <td>
                                 <Link to={`/editvideo/${video.VideoId}`} className="btn btn-warning bi bi-pen-fill me-2"></Link>
                                 <Link to={`/deletevideo/${video.VideoId}`} className="btn btn-danger bi bi-trash-fill me-2"></Link> 
                               </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}