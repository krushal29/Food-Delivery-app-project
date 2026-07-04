import React, { useEffect } from 'react'
import Layout  from '../layout/Layout'
import { redirect, useNavigate, useSearchParams } from 'react-router';
import axios from 'axios';
import { backendurl } from '../../root';
import Cookies from 'js-cookie'

const VerifyStripe = () => {
    const [searchParams,setSearchParams]=useSearchParams();
    const token=Cookies.get('Token');
    const success=searchParams.get('success');
    const orderId=searchParams.get('orderId');
    const navigate=useNavigate();


    useEffect(()=>{
        const verify=async ()=>{
            const resp=await axios.post(`${backendurl}/order/verifyStripe`,{success,orderId},{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            console.log("redsp",resp);
            const result=resp.data;
            if(result.data){
                navigate('/Feedback');
            }
            else{
                navigate('/checkout');
            }
        }
        verify();
      },[])
  return (
    <Layout></Layout>
  )
}

export default VerifyStripe