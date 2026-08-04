import React, { useState } from 'react';

const places = [
  {
    id: 1,
    name: 'น้ำตกเจ็ดสาวน้อย',
    location: 'อ.มวกเหล็ก จ.สระบุรี',
    description: 'น้ำตกที่มีทั้งหมด 7 ชั้น ไหลลดหลั่นลงมาในลำธาร บรรยากาศร่มรื่นไปด้วยต้นไม้น้อยใหญ่ เหมาะแก่การลงเล่นน้ำและพักผ่อนกับครอบครัว มีแก่งหินสวยงามตลอดทั้งปี',
    detail: 'อุทยานแห่งชาติน้ำตกเจ็ดสาวน้อย มีพื้นที่ครอบคลุม อ.มวกเหล็ก อ.วังม่วง จ.สระบุรี และ อ.ปากช่อง จ.นครราชสีมา ไฮไลต์คือลำห้วยมวกเหล็กที่มีสายน้ำไหลผ่านแก่งหินโสโครก เกิดเป็นน้ำตกชั้นสั้นๆ 7 ชั้น เหมาะสำหรับการเล่นน้ำ พักผ่อน และกางเต็นท์',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'วัดป่าสว่างบุญ',
    location: 'อ.แก่งคอย จ.สระบุรี',
    description: 'สถานที่ประดิษฐานมหาเจดีย์ 500 ยอดที่เรียงรายรอบเจดีย์ประธานอย่างสวยงามสีทองอร่าม บรรยากาศเงียบสงบ ล้อมรอบด้วยธรรมชาติ เหมาะสำหรับการทำบุญและปฏิบัติธรรม',
    detail: 'โดดเด่นด้วย มหาเวฬุเจดีย์ หรือ พระมหาเจดีย์ 500 ยอด มีเจดีย์องค์ประธานเส้นผ่าศูนย์กลาง 50 เมตร สูง 9 ชั้น และมีเจดีย์รายล้อมรอบทิศรวม 500 องค์ สร้างด้วยกระจกสีทองสวยงามวิจารณ์ตระการตาอย่างยิ่ง',
    image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'น้ำตกสามหลั่น',
    location: 'อ.เมือง จ.สระบุรี',
    description: 'น้ำตกที่ไหลลดหลั่นลงมาเป็น 3 ชั้นใหญ่ บนลานหินกว้างท่ามกลางป่าเขาที่อุดมสมบูรณ์ มีเส้นทางเดินศึกษาธรรมชาติ และลานกางเต็นท์พักแรมสำหรับนักท่องเที่ยวสายแคมป์ปิ้ง',
    detail: 'ตั้งอยู่ในอุทยานแห่งเขาสามหลั่น มีลักษณะเป็นลานหินกว้างเรียงซ้อนกันเป็น 3 ชั้น น้ำตกจะไหลผ่านชั้นหินลงมาอย่างสวยงาม โดยเฉพาะในช่วงฤดูฝนจะมีน้ำมากและน่าเที่ยวเป็นพิเศษ',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop'
  }
];

function Home({ onStart }) {
  const [selectedPlace, setSelectedPlace] = useState(null);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center my-10">
        <h2 className="text-3xl font-extrabold text-emerald-950">สถานที่ท่องเที่ยวยอดนิยม</h2>
        <p className="text-gray-500 mt-2">ค้นพบจุดเช็คอินห้ามพลาดในสระบุรี</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {places.map((place) => (
          <div 
            key={place.id}
            onClick={() => setSelectedPlace(place)}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group hover:-translate-y-1 border border-emerald-100"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src={place.image} 
                alt={place.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-emerald-700 transition-colors">
                {place.name}
              </h3>
              <p className="text-xs text-gray-600 mt-2 line-clamp-3">
                {place.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  📍 {place.location}
                </span>
                <span className="text-xs text-emerald-600 font-bold group-hover:translate-x-1 transition-transform">
                  ดูรายละเอียด →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-100">
            <div className="relative h-64">
              <img 
                src={selectedPlace.image} 
                alt={selectedPlace.name} 
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedPlace(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                📍 {selectedPlace.location}
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mt-3">{selectedPlace.name}</h3>
              <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                {selectedPlace.detail || selectedPlace.description}
              </p>

              <div className="mt-6 flex gap-3">
                <button 
                  onClick={() => setSelectedPlace(null)}
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-medium rounded-xl transition-colors text-sm shadow-md"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;