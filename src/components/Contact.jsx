import React from 'react';

function Contact() {
  // 4) ข้อมูลผู้จัดทำสมมติ
  const developer = {
    name: "นายณรงค์เดช พุทไธสง",
    id: "69319010028 (รหัสนักศึกษา)",
    email: "69319010028t@sbt.ac.th",
    phone: "080-613-2882",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80" // รูปภาพ Mockup profile
  };

  return (
    <div className="max-w-md mx-auto my-16 px-4">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        {/* ส่วนหัวสีสัน */}
        <div className="bg-gradient-to-r font-medium from-emerald-500 to-teal-600 h-32 flex items-end justify-center pb-4">
          <h2 className="text-white text-xl font-semibold">ข้อมูลผู้จัดทำเว็บไซต์</h2>
        </div>
        
        {/* รูปผู้จัดทำ */}
        <div className="flex justify-center -mt-16">
          <img 
            src={developer.avatarUrl} 
            alt={developer.name} 
            className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-md bg-white"
          />
        </div>

        {/* รายละเอียด */}
        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-1">{developer.name}</h3>
          <p className="text-emerald-600 font-medium text-sm mb-6">{developer.id}</p>
          
          <div className="text-left space-y-3 bg-gray-50 p-4 rounded-xl text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <span className="text-base">📧</span>
              <span><strong>อีเมล:</strong> {developer.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base">📞</span>
              <span><strong>เบอร์โทร:</strong> {developer.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base">🏫</span>
              <span><strong>คณะ/สาขา:</strong> เทคโนโลยีสารสนเทศ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;