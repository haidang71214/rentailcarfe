"use client";
import React, { useState } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Card, CardHeader } from "@heroui/card";
import './shit.css'
import {  fetchCreateVehicle } from "@/fetchApi";
import { toast } from "react-toastify";
import { useModal } from "./ModalProvider";
// enum loại xe
export enum VehicleType {
  CAR = "CAR",
  MOTORBIKE = "MOTORBIKE",
  BUS = "BUS",
  TRUCK = "TRUCK",
  BICYCLE = "BICYCLE",
}

// enum hãng xe
export enum BrandEnums {
  // Ô tô
  TOYOTA = "TOYOTA",
  HONDA = "HONDA",
  FORD = "FORD",
  HYUNDAI = "HYUNDAI",
  KIA = "KIA",
  BMW = "BMW",
  MERCEDES = "MERCEDES",
  AUDI = "AUDI",

  // Xe máy
  YAMAHA = "YAMAHA",
  SUZUKI = "SUZUKI",
  VESPA = "VESPA",
  PIAGGIO = "PIAGGIO",
  DUCATI = "DUCATI",
  TRIUMPH = "TRIUMPH",
}

export default function CreateNewCars() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [brand, setBrand] = useState<BrandEnums | "">("");
  const [types, setTypes] = useState<VehicleType | "">("");
  const [images, setImages] = useState<(File | null)[]>([null]);
  const {closeModal} = useModal();
  const [displayPrice, setDisplayPrice] = useState<string>("");


// khi blur thì format lại thành VND
const handlePriceBlur = () => {
  if (price > 0) {
    setDisplayPrice(price.toLocaleString("vi-VN")); // ví dụ: 1000000 -> 1.000.000
  }
};

// khi focus thì bỏ format để dễ sửa
const handlePriceFocus = () => {
  if (price > 0) {
    setDisplayPrice(String(price));
  }
};
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Lấy giá trị nhập thô, loại bỏ dấu chấm, dấu phẩy, ký tự không phải số
    const rawValue = e.target.value.replace(/\D/g, "");
    const numericValue = Number(rawValue);

    setPrice(numericValue);

    // format lại hiển thị
    if (!isNaN(numericValue)) {
      const formatted = numericValue.toLocaleString("vi-VN"); // format 1.000.000
      setDisplayPrice(formatted);
    } else {
      setDisplayPrice("");
    }
  };
  const handleFileChange = (index: number, file: File | null) => {
    const newImages = [...images];
    newImages[index] = file;

    if (index === images.length - 1 && file) {
      newImages.push(null);
    }

    setImages(newImages);
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("name", name);
  formData.append("price", String(price));
  formData.append("brand", brand);
  formData.append("types", types);

  images.forEach((file) => {
    if (file) {
      formData.append("images", file); // key phải khớp với @RequestPart("images")
    }
  });

  // Log để check
  formData.forEach((v, k) => console.log(k, v));

try {
  await fetchCreateVehicle(formData);
  toast.success("Tạo thành công")
  closeModal();
} catch (error) {
  toast.error("Lỗi")
  throw error
}
};

  return (
    <div>
      <Card>
        <CardHeader style={{textAlign:'center',fontFamily:"Arial, sans-serif",fontSize:20}}>Tạo xe mới</CardHeader>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
<div  style={{display:'flex',height: "50px"}}>
   <label>Tên xe</label>
 <Input
            isRequired
            placeholder="Tên xe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ height: "40px", marginBottom: "10px", width: "90%" }}
          />
</div>
         
<div style={{display:'flex',height: "50px"}}>
   <label>
Giá/ ngày:
   </label>
 <Input
  isRequired
  type="text"
  placeholder="VND"
  value={displayPrice}
  onChange={handlePriceChange}
  onBlur={handlePriceBlur}
  onFocus={handlePriceFocus}
  style={{ height: "40px", alignContent:'center',alignItems:'center', width: "90%" }}
/>
</div>
        
<div  style={{display:'flex',height: "50px"}}>
   <label>Hãng xe</label>

          {/* chọn brand từ enum */}
          <select
            required
            value={brand}
            onChange={(e) => setBrand(e.target.value as BrandEnums)}
            style={{ height: "40px", marginBottom: "10px", width: "90%" }}
          >
            <option value="">Chọn hãng xe</option>
            {Object.values(BrandEnums).map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
</div>
          {/* chọn type từ enum */}
          <div  style={{display:'flex',height: "50px"}}>
   <label>Loại xe</label>
          <select
            required
            value={types}
            onChange={(e) => setTypes(e.target.value as VehicleType)}
            style={{ height: "40px", marginBottom: "10px", width: "90%" }}
          >
            <option value="">Chọn loại xe</option>
            {Object.values(VehicleType).map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
</div>
          {/* render nhiều input file động */}
          {images.map((file, index) => (
            <input
              key={index}
              type="file"
              onChange={(e) => handleFileChange(index, e.target.files?.[0] || null)}
            />
          ))}

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Button
              type="submit"
              color="primary"
              className="px-4 py-2"
              style={{padding:10, borderRadius: "10px", color: "black", border: "0px" }}
            >
              Tạo xe
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
