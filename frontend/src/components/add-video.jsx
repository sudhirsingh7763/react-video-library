import { useEffect, useState } from "react"
import axios from "axios";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";


export function AddVideo(){

   const [categories,setCategories]=useState([{Category_Id:0,CategoryName:''}]);
   let navigate=useNavigate();
   const formik=useFormik({
      initialValues:{
        VideoId:0,
        Title:'',
        Url:'',
        Like:0,
        Comments:'',
        Category_Id:0   
    },
    onSubmit:(values)=>{
        axios.post('http://127.0.0.1:2200/addvideo', values);
        alert('Video Added Successfully..');
        navigate('/admindashboard');
    }
   })

   function LoadCategories(){
    axios.get('http://127.0.0.1:2200/categories')
    .then(response=>{
        response.data.unshift({Category_Id:-1, CategoryName:'select Category'});
        setCategories(response.data);
    })
   }
   
   useEffect(()=>{
    
    LoadCategories();

   },[]);

    return(
        <div>
            <form onSubmit={formik.handleSubmit}>
                <dl>
                <dt>Video Id </dt>
                <dd><input type="number" onChange={formik.handleChange}  name="VideoId"></input></dd>
                <dt>Title </dt>
                <dd><input type="text" onChange={formik.handleChange}  name="Title"></input></dd> 
                <dt>Url</dt>
                <dd><input type="text" onChange={formik.handleChange}  name="Url"></input></dd>
                <dt>Likes </dt>
                <dd><input type="number" onChange={formik.handleChange}  name="Likes"></input></dd>
                <dt>Comments</dt>
                <dd><input type="text" onChange={formik.handleChange}  name="Comments"></input></dd>
                <dt>Category</dt>
                <dd>
                    <select name="Category_Id" onChange={formik.handleChange}>
                       {
                         categories.map(category=>
                            <option value={category.Category_Id} key={category.Category_Id}>
                               {category.CategoryName.toUpperCase()}
                             </option>
                        )
                       }
                    </select>
                </dd>
            </dl>
            <button type="submit" className="btn btn-primary">Add</button>
            </form>
        </div>
    )
}