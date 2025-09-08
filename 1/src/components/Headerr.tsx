import React from "react";
import { HomeOutlined } from "@ant-design/icons";
export default function header() {
  return (
    <div style={{ background: "green", height: "20vh" }}>
      <HomeOutlined />
      <span> Quan ly kho</span>
    </div>
  );
}
