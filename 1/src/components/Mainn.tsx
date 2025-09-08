import React, { useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import Form from "react-bootstrap/Form";


  interface infoHomes {
    name?: string;
    address?: string;
    active?: "true" | "false";
  }
export default function main() {

  const [listHome, setListHome] = useState<infoHomes>([]);
  //ten
  const [inputvalueName, setInputvalueName] = useState("");
  //dia chi
  const [inputvalueAddress, setInputvalueAddress] = useState("");
  //hoat dong
  const [inputvalueActive, setInputvalueActive] = useState("false");

  //loi
  const [error, setError] = useState("");

  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputvalueName(e.target.value);
  };

  const handleChangeAddress = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputvalueAddress(e.target.value);
  };

  const handleChangeActive = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setInputvalueActive(e.target.value);
  };

  const handleAdd = () => {
    if (inputvalueName === "") {
      setError("khong duoc bo trong thong tin");
    } else {
      setListHome([
        ...listHome,
        {
          name: inputvalueName,
          address: inputvalueAddress,
          active: inputvalueActive,
        },
      ]);
      setInputvalueName("");
      setInputvalueAddress("");
      setError("");
    }
  };

  const handleDelete = (index: number) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa note này?");
    if (confirmDelete) {
      setNotes(listHome.filter((_, i) => i !== index));
    }
  };
  return (
    <div>
      <PlusOutlined /> <span>them kho moi</span>
      <div>
        <input type="text" placeholder="ten kho" onChange={handleChangeName} />
        <br />
        <span>{error}</span>
        <br />
        <input
          type="text"
          placeholder="dia chi"
          onChange={handleChangeAddress}
        />
        <br />

        <Form.Select
          aria-label="Default select example"
          onChange={handleChangeActive}
        >
          <option value="active">Dang hoat dong</option>
          <option value="unActive">Ngung hoat dong</option>
        </Form.Select>

        <button onClick={handleAdd}> them</button>
      </div>
      <div>
        {notes.map((listHome, index) => (
          <div key={index}>
            <span>
              {note}

              <button className="container">
                <DeleteOutlined onClick={() => handleDelete(index)} />
              </button>

              <button>
                <EditOutlined />
              </button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
