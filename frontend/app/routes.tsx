import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("./pages/homePage/Home.jsx"),
    // index("./component/AllBill/AllBill.jsx"),
    route('/login',"./pages/login/Login.jsx"),
    route('/signup',"./pages/signupPage/SignupPage.jsx"),
    route('/cart','./pages/cartPage/CartPage.jsx'),
    route('/checkout','./pages/Checkout/CheckOut.jsx'),
    route('/orders','./pages/ordersPage/OrderPage.jsx'),
    route('/Feedback','./pages/FeedbackPage/FeedBackPage.jsx'),
    route('/verify','./component/verifyStripe/VerifyStripe.jsx'),
    route('/ForgotPassword','./pages/ForgotPage/ForgotPage.jsx'),
    route('/Profile','./pages/ProfilePage/ProfilePage.jsx')
] satisfies RouteConfig;
