// ตั้งค่าหน้ารวมภารกิจ (แก้ได้ในหน้า GitHub: กดดินสอ ✏️ แล้ว Commit)
// sheetId: รหัส Google Sheet (ส่วนระหว่าง /d/ กับ /edit ในลิงก์) ที่มีแท็บ "ภารกิจ"
//          ว่าง = ใช้รายการใน fallback ด้านล่าง
// fallback: รายการสำรอง ใช้เมื่อยังไม่เชื่อม Sheet หรือโหลด Sheet ไม่ได้
window.HUB_CONFIG = {
  sheetId: '',
  tab: 'ภารกิจ',
  fallback: [
    {name:'ลอยกระทง 2569', start:'2026-11-24', end:'', theme:'ลอยกระทง',
     url:'https://chuchubankblanc.github.io/motorlance_erawan_2570/loy2569/', demo:'',
     sheet:'เชื่อมแล้ว', note:'แท็บในเว็บ Motorlance หลัก อ่าน Sheet 2 ไฟล์ (admin + สาธารณะ)'},
    {name:'งานพระราชทานเพลิงพระบรมศพ', start:'2026-12-16', end:'', theme:'ไว้ทุกข์',
     url:'https://ems-bangkok.github.io/royal-cremation-16Dec2569/',
     demo:'https://ems-bangkok.github.io/royal-cremation-16Dec2569/demo/',
     sheet:'เชื่อมแล้ว', note:'ธีมไว้ทุกข์ เชื่อม Google Sheet จริงแล้ว'},
    {name:'งานพระบรมศพ ปฏิบัติการพิเศษ', start:'2026-12-17', end:'', theme:'ไว้ทุกข์',
     url:'https://chaithawat-er-work.github.io/17december-operation/', demo:'',
     sheet:'เชื่อมแล้ว', note:'ธีมไว้ทุกข์ ทีมชุดปฏิบัติการทางการแพทย์ standby รอบสนามหลวงและแม่น้ำเจ้าพระยา'}
  ]
};
