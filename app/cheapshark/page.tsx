"use client";
import axios from "axios";
import { useEffect, useState } from "react";

function JikanPage() {
    const [animations, setAnimations] = useState([]);

    useEffect(() => {
        function fetchAnimations() {
            axios.get('https://www.cheapshark.com/api/1.0/deals').then((response) => {
                console.log(response);
                setAnimations(response.data);
            });
        }
        fetchAnimations();
    }, []);

    const calculateDiscount = (normalPrice, salePrice) => {
        if (!normalPrice || normalPrice === 0) return 0;
        return Math.round(((normalPrice - salePrice) / normalPrice) * 100);
    };

    return (
        <div>
            <h1 className="text-4xl text-center my-5">รายการเกมส์ลดราคา จาก CheapShark API</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
                {animations.map((item) => {
                    const discount = calculateDiscount(item.normalPrice, item.salePrice);
                    return (
                        <div key={item.dealID} className="bg-gray-600 p-4 rounded">
                            <h2 className="text-center text-lg font-bold mb-2">{item.title}</h2>
                            <div className="flex justify-center mb-3">
                                <img src={item.thumb} alt={item.title} className="w-full h-32 object-cover" />
                            </div>
                            <div className="text-white text-sm space-y-1">
                                <p>ราคาปกติ: <span className="line-through">${item.normalPrice}</span></p>
                                <p>เหลือ: <span className="font-bold text-yellow-400">${item.salePrice}</span></p>
                                <p>ถูกกว่าเดิม: <span className="font-bold text-green-400">{discount}%</span></p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
export default JikanPage;