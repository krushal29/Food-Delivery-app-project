import React from "react";
import Layout from "../../component/layout/Layout";
import LoginComponent from "../../component/loginComponent/LoginComponent";
import Offers from "../../component/offers/Offers";

const Login = () => {
  return (
    <Layout>
     <LoginComponent/>
     <Offers/>
    </Layout>
  );
};

export default Login;
