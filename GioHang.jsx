import React, { useState } from "react";

export default function ShoppingCart() {
  const products = [
    { name: "Sách", price: 10000 },
    { name: "Bút", price: 5000 },
    { name: "Vở", price: 7000 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h3>Bài 3</h3>

      <h4>Sản phẩm</h4>
      {products.map((p, index) => (
        <div key={index}>
          {p.name} - {p.price}đ{" "}
          <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
        </div>
      ))}

      <h4>Giỏ hàng</h4>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.name} - {item.price}đ
          </li>
        ))}
      </ul>
      <p>
        <b>Tổng cộng: {total}đ</b>
      </p>
    </div>
  );
}
