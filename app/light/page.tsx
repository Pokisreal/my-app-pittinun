"use client"
import { useState } from "react";

function LightPage() {
    const [isLightOn, setIsLightOn] = useState(false);
    return (
        <div className="bg-pink-200">
            <div className="text-center mt-6 p-4 text-6xl">
                <h1>บทเรียนที่1 state การเปิด/ปิด หลอดไฟ</h1>
            </div>
            <div className="flex justify-center">
                <button type="button" 
                className="bg-green-300 p-5 rounded-3xl text-xl hover:bg-red-400 cursor-pointer"
                onClick={() => setIsLightOn(!isLightOn)}>
                    เปิด/ปิดหลอดไฟ
                </button>
            </div>
            <div className="text-center text-5xl mt-5">
                <h1>สถานะหลอดไฟ: {isLightOn ? "เปิด" : "ปิด"}</h1>
                <div className="flex justify-center mt-5">
                {isLightOn ? <img src = "https://www.w3schools.com/js/pic_bulbon.gif"/>: <img src = "https://www.w3schools.com/js/pic_bulboff.gif" /> }
                </div>
            </div>
        </div>
    );
}

export default LightPage