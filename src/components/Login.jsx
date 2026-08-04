import React, { useState } from 'react';
// 📥 ดึงข้อมูลบัญชีผู้ใช้ทั้งหมดจากไฟล์ users.json เข้ามาตรวจสอบ
import userData from '../users.json';

function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 🔍 วนลูปหาในไฟล์ users.json ว่ามี "อีเมล" และ "รหัสผ่าน" ที่กรอกเข้ามาไหม
    const userFound = userData.find(
      (user) => user.email === email && user.password === password
    );

    if (userFound) {
      alert(`🎉 เข้าสู่ระบบสำเร็จ!\nยินดีต้อนรับคุณ: ${userFound.name}`);
      onLoginSuccess(); // สั่งเปิดสวิตช์ความปลอดภัยพาเข้าหน้าแรกของเว็บไซต์
    } else {
      alert("❌ อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง");
    }
  };

  return (
    // 🌄 ปรับพื้นหลังหลักให้เป็นภาพน้ำตกป่าเขาธรรมชาติใสสะอาดและจัดกึ่งกลางหน้าจอ
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden bg-emerald-950">
      <img 
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80" 
        alt="Saraburi Nature Background" 
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 select-none pointer-events-none"
      />
      
      {/* ชั้นเลเยอร์สีเขียวเข้มกลืนธรรมชาติเพื่อช่วยเพิ่มมิติ */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/80 via-transparent to-emerald-900/40"></div>

      {/* 📦 กล่องล็อกอินแบบกระจกแก้วโปรงแสงกระจายเงา (Glassmorphism Effect) */}
      <div className="relative max-w-md w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/40 p-8 md:p-10 transform transition duration-300">
        
        {/* หัวข้อด้านบนตกแต่งด้วยไอคอนธรรมชาติ */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-600/10 text-emerald-700 text-3xl mb-4 shadow-inner">
            🏕️
          </div>
          <h2 className="text-3xl font-extrabold text-emerald-950 tracking-tight">เข้าสู่ระบบ</h2>
          <p className="text-emerald-800/70 mt-2 text-sm font-medium">เพื่อบันทึกสถานที่ท่องเที่ยวที่คุณชื่นชอบ</p>
        </div>

        {/* ฟอร์มกรอกข้อมูลสไตล์มินิมอลธรรมชาติ */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-emerald-950 mb-1.5">อีเมล</label>
            <input 
              type="email" required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/60 focus:bg-white rounded-2xl border border-emerald-900/10 focus:ring-2 focus:ring-emerald-500 outline-none transition-all duration-200 placeholder-emerald-800/40 text-emerald-950"
              placeholder="กรอกอีเมลของคุณ"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-sm font-semibold text-emerald-950">รหัสผ่าน</label>
              <a href="#" className="text-xs text-emerald-700 hover:text-emerald-800 font-bold hover:underline transition">ลืมรหัสผ่าน?</a>
            </div>
            <input 
              type="password" required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/60 focus:bg-white rounded-2xl border border-emerald-900/10 focus:ring-2 focus:ring-emerald-500 outline-none transition-all duration-200 placeholder-emerald-800/40 text-emerald-950"
              placeholder="••••••••"
            />
          </div>

          {/* แถบจำรหัสผ่าน */}
          <div className="flex items-center">
            <input 
              id="remember" type="checkbox" 
              className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-emerald-900/20 rounded accent-emerald-600 cursor-pointer" 
            />
            <label htmlFor="remember" className="ml-2 block text-sm text-emerald-900/80 font-medium cursor-pointer select-none">
              จดจำฉันไว้ในระบบ
            </label>
          </div>

          {/* 🟢 ปุ่มล็อกอินไล่เฉดสีป่าไม้ทรงพลัง */}
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3.5 rounded-2xl transition duration-300 shadow-lg shadow-emerald-700/20 mt-4 active:scale-[0.98]"
          >
            เข้าสู่ระบบ 🎒
          </button>
        </form>

        {/* แถบสลับไปหน้าสมัครสมาชิก */}
        <div className="mt-8 text-center border-t border-emerald-900/5 pt-6">
          <p className="text-emerald-900/70 text-sm font-medium">
            ยังไม่มีบัญชีสมาชิกใช่ไหม?{' '}
            <button 
              type="button" 
              onClick={onSwitchToRegister} 
              className="text-emerald-700 font-extrabold hover:text-emerald-800 hover:underline bg-transparent border-none cursor-pointer"
            >
              สมัครสมาชิกใหม่ที่นี่
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;