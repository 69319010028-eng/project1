import React from 'react';

// 📋 ชุดข้อมูลสถานที่ท่องเที่ยวสระบุรีตรงตามโจทย์จริง (ลบรูปสิงโตออกเรียบร้อย)
const attractionsData = [
  {
    id: 1,
    title: "น้ำตกเจ็ดสาวน้อย",
    description: "น้ำตกที่มีทั้งหมด 7 ชั้น ไหลลดหลั่นลงมาในลำธาร บรรยากาศร่มรื่นไปด้วยต้นไม้น้อยใหญ่ เหมาะแก่การลงเล่นน้ำและพักผ่อนกับครอบครัว มีแก่งหินสวยงามตลอดทั้งปี",
    location: "อ.มวกเหล็ก จ.สระบุรี",
    // 🌊 ภาพน้ำตกป่าเขาใสสะอาดธรรมชาติในไทย
    imageUrl: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "วัดป่าสว่างบุญ",
    description: "สถานที่ประดิษฐานมหาเจดีย์ 500 ยอดที่เรียงรายรอบเจดีย์ประธานอย่างสวยงามสีทองอร่าม บรรยากาศเงียบสงบ ล้อมรอบด้วยธรรมชาติ เหมาะสำหรับการมาทำบุญและปฏิบัติธรรม",
    location: "อ.แก่งคอย จ.สระบุรี",
    // 🛕 ภาพวัดวาอารามเจดีย์ศักดิ์สิทธิ์สีทองงดงาม
    imageUrl: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    title: "น้ำตกสามหลั่น",
    description: "น้ำตกที่ไหลลดหลั่นลงมาเป็น 3 ชั้นใหญ่ บนลานหินกว้างท่ามกลางป่าเขาที่อุดมสมบูรณ์ มีเส้นทางเดินศึกษาธรรมชาติ และลานกางเต็นท์พักแรมสำหรับนักท่องเที่ยวสายแคมป์ปิ้ง",
    location: "อ.เมือง จ.สระบุรี",
    // 🌲 ภาพลำธารและสะพานไม้ในอุทยานแห่งชาติร่มรื่น
    imageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&auto=format&fit=crop&q=80"
  }
];

function Attractions() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-10">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">สถานที่ท่องเที่ยวยอดนิยม</h2>
        <p className="text-slate-500 text-sm font-medium">ค้นพบจุดเช็คอินห้ามพลาดในสระบุรี</p>
      </div>

      {/* Grid แสดงการ์ดทั้ง 3 สถานที่ในดีไซน์ขอบมนสวยงามธรรมชาติ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {attractionsData.map((place) => (
          <div key={place.id} className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-slate-200/60 border border-slate-100 flex flex-col group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="h-52 overflow-hidden relative bg-slate-100">
              <img 
                src={place.imageUrl} 
                alt={place.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                // 💡 แก้ไขภาพสำรองให้เป็นภาพป่าไม้ลำธารแทนรูปสิงโตตัวเดิม
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&auto=format&fit=crop&q=80";
                }}
              />
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">{place.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed line-clamp-4">{place.description}</p>
              </div>
              <div className="flex items-center text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl w-fit">
                📍 {place.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Attractions;