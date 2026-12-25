// Tổng hợp TMH 2027 theo đơn vị từ TMH/data → DanhGia2027/tmh.json (tab Thông minh hóa của trang Đánh giá 2027).
// Chạy: node .github/scripts/tong-hop-tmh.js
const fs = require('fs'), path = require('path');
const goc = path.join(__dirname, '..', '..');
function tongHop(){
  const doc = f => JSON.parse(fs.readFileSync(path.join(goc, 'TMH', 'data', f), 'utf8'));
  const hm = doc('hang_muc.json'), dc = doc('doi_chieu_phieu_2027.json');
  const by = {}, o = d => by[d] ??= {dv:d,sp:0,bt:0,nop:0,dat:0,ht:0,ch:0,it:0,ai:0}, t = dc.tong_hop.filter(x=>x.kl!=='Ngoài đăng ký');
  t.forEach(x=>{const r=o(x.dv),l=x.l2||{}; r.sp++; if(l.mau==='v1.2') r.nop++; if(l.tt==='Đạt') r.dat++; else if(l.tt==='Yêu cầu hoàn thiện') r.ht++; else r.ch++;});
  hm.filter(x=>x.nam===2027).forEach(x=>{const r=o(x.dv); r.bt++; r.it+=x.mm_it||0; r.ai+=x.mm_ai||0;});
  const dv = Object.values(by).sort((a,b)=>b.sp-a.sp||a.dv.localeCompare(b.dv));
  dv.forEach(r=>{r.it=Math.round(r.it*10)/10; r.ai=Math.round(r.ai*10)/10;});
  return {cap_nhat:dc.cap_nhat, ngoai:dc.tong_hop.length-t.length, dv};
}
module.exports = tongHop;
if (require.main === module) fs.writeFileSync(path.join(goc, 'DanhGia2027', 'tmh.json'), JSON.stringify(tongHop(), null, 1) + '\n');
