function HomePage() {
  return (<div className="bg-amber-200 text-black mt-10 p-3">
    <div className="text-center mt-3 p-3 border-2 border-red-500">
      <h1 className="text-4xl">Welcome to My App</h1>
      <p className="text-lg mt-5">นี้คือ Next.js ที่ฉันเขียนเพื่อสอนนักศึกษา</p>
    </div>
    <div className="text-center text-2xl mt-6 text-blue-500">
      <a href="/light">บทเรียนที่ 1 state ของการเปิด/ปิด หลอดไฟ</a>
      <br></br>
      <a href="/count">บทเรียนที่ 2 state ของการเพิ่มลดตัวเลข</a>
      <br></br>
      <a href="/form">บทเรียนที่ 3 formกรอกข้อมูล</a>
      <br></br>
      <a href="/jikan">บทเรียนที่ 4 ดึงข้อมูลจาก API ของ Jikan</a>
      <br></br>
      <a href="/news">บทเรียนที่ 5 ดึงข้อมูลจาก newsdata.io</a>
      <br></br>
      <a href="/cheapshark">บทเรียนที่ 6 ดึงข้อมูลจาก cheapshark.com</a>
    </div>
  </div>
  );
}

export default HomePage;