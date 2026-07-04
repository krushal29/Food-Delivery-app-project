import { useState } from "react";
import { FaStar } from "react-icons/fa";
import axios from 'axios'
import {backendurl} from '../../root'
import Cookies from 'js-cookie'
import { useNavigate } from "react-router";

const FeedbackComponent = () => {
  const token=Cookies.get("Token");
  const navigate=useNavigate();
  const [form,setForm]=useState({
    Name:"",
    email:"",
    rating:0,
    Comment:""
  })


  const onChange=(e)=>{
    const {value,name}=e.target;
    setForm({...form,[name]:value})
  }

  const onClick=(star)=>{
    setForm({...form,rating:star});
  }

  const onFormHandler=async()=>{
    try{
        const resp=await axios.post(`${backendurl}/feedback/setFeedback`,{form},{
          headers:{
            Authorization:`Bearer ${token}`
          }
        });
        const result=resp.data;
        if(result.data){
          navigate('/cart');
        }
    }catch(e){
        console.log(e);
    }
  }
  return (
    <div className=" w-full flex justify-center h-[80vh] items-center">
      <div className="w-[25%] px-3 py-2">
        <h1 className="text-center text-3xl text-gray-600">Feedback Form</h1>
        <div>
          <input
            type="text"
            placeholder="Name"
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
            name="Name"
            value={form.Name}
            onChange={onChange}

          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
            name="email"
            value={form.email}
            onChange={onChange}
          />
        </div>
        <div className="mt-2">
          <p>Share your experience in scaling</p>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star, index) => (
              <FaStar
                key={index}
                onClick={() => onClick(star)}
                className="cursor-pointer w-5"
                style={{ fontSize: "25",color:star<=form.rating?"gold":"gray" }}
              />
            ))}
          </div>
        </div>
        <div className="mt-2">
          <textarea
            className="w-full border-2 outline-none border-gray-200 px-3 py-1 rounded-[5px]"
            name="Comment"
            value={form.Comment}
            onChange={onChange}
            id=""
            rows={5}
            placeholder="Add your comments"
          ></textarea>
        </div>
        <div className="align-middle text-center mt-7 cursor-pointer">
          <button className="bg-black text-white px-10 py-1.5 cursor-pointer w-[40%]" onClick={onFormHandler}>
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackComponent;
