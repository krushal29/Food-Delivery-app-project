import { type RouteConfig, route } from "@react-router/dev/routes";


export default [
    route('/adminLogin', './Pages/adminLoginPage/AdminLogin.jsx'),
    route('/addProduct', './Pages/AddProductPage/AddProductPage.jsx'),
    route('/List', './Pages/listItemPage/ListPage.jsx'),
    route('/order', './Pages/allorderPage/AllOrderPage.jsx'),
    route('/adminfeedback','./Pages/feedbackPage/FeedbackPage.jsx'),
    route('/AllUser','./Pages/userPage/UserPage.jsx'),
    route('/AllInfo','./Pages/AllinfoPage/AllInfoPage.jsx'),
    route('/AddCity','./Pages/AddCityPage/AddCityPage.jsx')
] satisfies RouteConfig;
