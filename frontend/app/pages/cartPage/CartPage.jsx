import React from 'react'
import Layout from '../../component/layout/Layout'
import CartComponent from '../../component/cartComponent/CartComponent'
import Offers from '../../component/offers/Offers'

const CartPage = () => {
  return (
   <Layout>
    <CartComponent/>
    <Offers/>
    </Layout>
  )
}

export default CartPage