import React from 'react'
import Layout from '../../component/layout/Layout'
import SignupComponent from '../../component/signupComponent/SignupComponent'
import Offers from '../../component/offers/Offers'

const SignupPage = () => {
  return (
    <Layout>
        <SignupComponent/>
        <Offers/>
    </Layout>
  )
}

export default SignupPage