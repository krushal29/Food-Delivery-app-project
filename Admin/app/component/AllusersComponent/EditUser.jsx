import { useState } from "react"
import axios from 'axios'
import { backendurl } from "../../root";


const EditUser = ({token,onClose,user}) => {
    const [formData,setFormData]=useState({
        email:user?.email||" ",
        role:user?.role||"user",
        Name:user?.Name||" "
    });

    console.log(formData);
    const OnChangeHandler=(e)=>{
        const {name,value}=e.target;
        setFormData({...formData,[name]:value});
    }


    const onSave=async()=>{
        try{
            const fetchData=await axios.post(`${backendurl}/user/EditDetail`,{formData,id:user?._id},{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            const result=fetchData.data;
            if(result.data){
                onClose();
            }
        }catch(e){
            console.log(e);
        }
    }
    


  return (
    <div className="shadow-2xl bg-white relative w-[30%] p-6 rounded-2xl">
        <h1 className="text-2xl font-bold mb-5">Edit Profile</h1>
        <div className="flex items-center">
            <label htmlFor="" className="pr-2">Name</label>
            <input type="text" name="Name" value={formData.Name} onChange={OnChangeHandler} className="border-1 outline-none w-full py-0.5 rounded-[5px] placeholder:ml-1" />
        </div>
        <div className="flex mt-4 items-center">
            <label htmlFor="" className="pr-3">
            Email
            </label>
            <input className="border-1 outline-none w-full py-0.5 rounded-[5px]" name="email" value={formData.email} type="email" onChange={OnChangeHandler}/>
        </div>
        <div className="flex mt-4 items-center">
            <label htmlFor="" className="pr-6">role</label>
            <select className="border-1 w-full py-1 rounded-[5px] outline-none" value={formData.role} name="role" onChange={OnChangeHandler} id="">
                <option value="admin">admin</option>
                <option value="user">user</option>
            </select>
        </div>
        <div className="mt-7">
            <button className="bg-black text-white mr-1 py-2 px-9 rounded-[5px] cursor-pointer" onClick={onSave}>Save</button>
            <button className="bg-gray-500 text-white mr-1 py-2 px-9 rounded-[5px] cursor-pointer" onClick={onClose}>Close</button>
        </div>
    </div>
  )
}

export default EditUser