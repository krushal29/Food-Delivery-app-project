import React, { useEffect } from 'react'
import Navbar from '../navbar/Navbar'
import { useNavigate } from 'react-router';
import Cookies from 'js-cookie'

const AdminLayout = ({children}) => {
  const navigate = useNavigate();
  useEffect(() => {
    const isLogin = sessionStorage.getItem("isLogin") === "true";
    const role=sessionStorage.getItem('role')==="admin";
    if (!isLogin) {
      navigate("/adminLogin");
    }
    if(!role){
      sessionStorage.removeItem('role');
      sessionStorage.removeItem('isLogin');
      Cookies.remove('Token');
      navigate('/adminLogin');
    }
    
  }, [navigate]);
  
  return (
    <div className='flex'>
        <Navbar/>
              {children}
    </div>
  )
}

export default AdminLayout