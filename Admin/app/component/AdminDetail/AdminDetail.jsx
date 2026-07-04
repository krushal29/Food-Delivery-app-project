import axios from "axios";
import { useEffect, useState } from "react"
import { backendurl } from "../../root";
import Cookies from 'js-cookie'

const AdminDetail = () => {
    const [AdminDetail,setAdminDetail]=useState({});
    const token=Cookies.get("Token");

    useEffect(()=>{
        const FetchData=async()=>{
            try{
                const resp=await axios.get(`${backendurl}/user/LoginDetail`,{
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                })
                const result=resp.data;
                console.log('====================================');
                console.log(result);
                console.log('====================================');
                if(result.data){
                    setAdminDetail(result.message);
                }
                
            }catch(e){
                console.log(e);
            }
        }
        FetchData();
    },[])
  return (
    <div className="bg-amber-200 w-full py-3 text-center">
        <div className="flex justify-center">
        <img src="https://cdn-icons-png.flaticon.com/128/2202/2202112.png" alt="" />
        </div>
        <div className="pt-2">
                <p><span className="font-bold">Name:</span>{AdminDetail.UserName}</p>
                <p><span className="font-bold">Email:</span>{AdminDetail.Email}</p>
                <p><span className="font-bold">Role:</span>{AdminDetail.role}</p>
        </div>
    </div>
  )
}

export default AdminDetail