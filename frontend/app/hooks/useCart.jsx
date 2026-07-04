import axios from "axios";
import { useEffect, useState } from "react";

const useCart = (backendurl, token) => {
  const [CartData, setcartData] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [Product_id, setProduct_id] = useState([{}]);
  const [TotalCart, setTotalCart] = useState(0);
  // const [key, setKey] = useState();

  const getCartData = async () => {
    try {
      const resp = await axios.get(`${backendurl}/order/getCartDetail`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = resp.data;
      console.log("result", result);
      if (result.data) {
        setcartData(result.ProductDetail1);
      } else {
      }
    } catch (e) {
      console.log(e);
    }
  };

  const CountPrice = () => {
    let totalPrice = 0;

    CartData.map((val) => {
      totalPrice += val.Price * val.Quantity;
    });
    setTotalPrice(totalPrice);
  };

  const ProductID = () => {
    const Name = CartData.map((val) => val.Name);
    const Quantity = CartData.map((val) => val.Quantity);
    const ProductPrice = CartData.map((val) => val.Price);
    const ProductImage = CartData.map((val) => val.Image);
    const result = Name.map((val, i) => ({
      Name: val,
      Quantity: Quantity[i],
      ProductPrice: ProductPrice[i],
      ProductImage: ProductImage[i],
    }));
    setProduct_id(result);
  };

  const onQuantity = async (e, product_id) => {
    const resp = await axios.post(
      `${backendurl}/order/addCart`,
      { product_id },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const result = resp.data;
    if (result.data) {
      await getCartData();
      // await CartLength();
    }
  };

  // const CartLength = async () => {
  //   const Cartlength = CartData.reduce((acc, item) => acc + item.Quantity, 0);
  //   setTotalCart(Cartlength);
  // };



  const CartLength = async () => {
    try {
      const resp = await axios.get(`${backendurl}/order/getCartDetail`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = resp.data;
      if (result.data) {
        const cart = result.ProductDetail1;
        const Cartlength = cart.reduce((acc, item) => acc + item.Quantity, 0);
        setTotalCart(Cartlength);
        // setKey(Math.random())
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    getCartData();
  }, []);

  useEffect(() => {
    CountPrice();
    ProductID();
    CartLength();
  }, [CartData]);


  // useEffect(() => {
  //   CartLength();
  // }, [key]);

  
  return {
    CartData,
    totalPrice,
    getCartData,
    Product_id,
    onQuantity,
    TotalCart,
    CartLength,
  };
};

export default useCart;
