(()=>{
 const fa=new Intl.DateTimeFormat('en-u-ca-persian-nu-latn',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'});
 const pad=n=>String(n).padStart(2,'0');
 function toJalali(iso){const d=new Date(iso+'T12:00:00+03:30');const p=Object.fromEntries(fa.formatToParts(d).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));return `${p.year}/${pad(p.month)}/${pad(p.day)}`}
 function toGregorian(value){const m=String(value||'').trim().replace(/[۰-۹]/g,x=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(x)).replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);if(!m)throw Error('تاریخ را به‌شکل ۱۴۰۵/۰۸/۰۴ وارد کنید');const target=`${Number(m[1])}/${pad(m[2])}/${pad(m[3])}`;const start=Date.UTC(Number(m[1])+621,2,19,12);for(let i=0;i<370;i++){const d=new Date(start+i*86400000),iso=`${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`;if(toJalali(iso)===target)return iso;}throw Error('تاریخ شمسی معتبر نیست')}
 window.JalaliDate={toJalali,toGregorian,today:()=>toJalali(new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Tehran'}))};
})();
