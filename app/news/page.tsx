"use client";
import axios from "axios";
import { useEffect, useState } from "react";

function News() {
    const [animations, setNews] = useState([]);

    useEffect(() => {
        function fetchnews() {
            axios.get('https://newsdata.io/api/1/latest?apikey=pub_5281385ba9e64182517f03918881c22ab1bf1&language=th').then((response) => {
                console.log(response);
                setNews(response.data.results);
            });
        }
        fetchnews();
    }, []);

    return <div>
        <h1 className="text-4xl text-center my-5">รายการข่าวจาก API</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
            {animations.map((item) => {
                return (
                    <div key={item.article_id} className="bg-gray-600">
                        <h2 className="text-center text-2xl">{item.title}</h2>
                        <div className="flex justify-center mt-2">
                            <img src={item.image_url} alt={item.title} />
                        </div>
                        <div className="p-2">{item.description}</div>
                    </div>
                );       
                    
        
            })}
    </div>
    </div>;

}
export default News;