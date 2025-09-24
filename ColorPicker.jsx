import React, { useState } from "react";

function ColorBox({ color }) {
  return (
    <div
      style={{
        width: "100px",
        height: "100px",
        border: "1px solid black",
        marginTop: "10px",
        backgroundColor: color,
      }}
    ></div>
  );
}

export default function ColorPicker() {
  const [color, setColor] = useState("");

  return (
    <div>
      <h3>Bài 2</h3>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("blue")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>

      <ColorBox color={color} />
    </div>
  );
}
