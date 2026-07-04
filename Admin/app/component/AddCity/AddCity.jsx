import { useEffect } from "react"
import axios from 'axios'
import { backendurl } from "../../root"
import Cookies from 'js-cookie'
import { useState } from "react"
import AddCityPopup from "./AddCityPopup"
import { IoMdClose } from "react-icons/io";

const AddCity = () => {
    const token = Cookies.get("Token");
    const [AllOTP, setAllOTP] = useState([]);
    const [showNewCity, setShowNewCity] = useState(false)
    const [form, setForm] = useState({
        Zipcode: "",
        State: "",
        city: "",
        Country: ""
    })

    const fetchData = async () => {
        const data = await axios.get(`${backendurl}/Zipcode/GetAllZipCode`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        console.log(data.data);
        const result = data.data;
        if (result.data) {
            setAllOTP(result.message)
        }
    }

    useEffect(() => {
        fetchData();
    }, [])


    const newCityHandle = () => {
        setShowNewCity(true)
    }

    const onCloseHandle = () => {
        setShowNewCity(false)
    }


    const onChangeHandle = (e) => {
        const { name, value } = e.target;

        setForm({ ...form, [name]: value })
    }

    console.log(form);
    const OnSubmitHandle = async () => {
        try {
            const sendData = await axios.post(`${backendurl}/Zipcode/addZipCode`, form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const result = sendData.data;
            console.log(result);
            if (result.data) {
                setShowNewCity(false)
                fetchData()
            }
            else {
                alert(result.message)
            }
        } catch (e) {
            console.log(e);
        }
    }


    const DeletePincode=async(id)=>{
        try{
            const DeletePincode=await axios.post(`${backendurl}/Zipcode/deleteZipcode`,{id},{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            const result=DeletePincode.data;
            if(result.data){
                fetchData()
            }
        }catch(e){
            console.log(e);
        }
    }


    return (
        <div className="w-[80%] p-10">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Add City</h1>
                <button className="border-1 border-none bg-red-400 p-2 rounded-xl cursor-pointer" onClick={newCityHandle}>Add New City</button>
            </div>

            <div className="pt-3">
                <table className="w-full text-center">
                    <tr className="border-b h-10">
                        <th>#</th>
                        <th>Pincode</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Country</th>
                        <th>Action</th>
                    </tr>
                    {AllOTP.map((data, index) => (
                        <tr className="border-b h-10">
                            <td>{index + 1}</td>
                            <td>{data.Zipcode}</td>
                            <td>{data.City}</td>
                            <td>{data.State}</td>
                            <td>{data.Country}</td>
                            <td><div className="flex justify-center"><IoMdClose className="cursor-pointer text-2xl" onClick={()=>DeletePincode(data._id)}/></div></td>
                        </tr>
                    ))}
                </table>
            </div>

            {showNewCity && <div className="fixed backdrop-blur-sm inset-0 flex justify-center items-center"><AddCityPopup onCloseHandle={onCloseHandle} OnSubmitHandle={OnSubmitHandle} onChangeHandle={onChangeHandle} form={form} /></div>}
        </div>
    )
}

export default AddCity