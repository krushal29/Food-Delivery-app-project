import CheckoutComponent from "../../component/checkoutComponent/CheckoutComponent"
import Layout from "../../component/layout/Layout"
import Offers from "../../component/offers/Offers"

const CheckOut = () => {
  return (
    <Layout>
        <CheckoutComponent/>
        <Offers/>
    </Layout>
  )
}

export default CheckOut