import { useState } from "react";

const C = "#3D5A99";

const Q = {
  sales: [
    ["هل يوجد مدير مبيعات واضح الصلاحيات؟", ["لا يوجد","موجود لكن دوره محدود","مدير مبيعات واضح وفعال"]],
    ["هل توجد اهداف مبيعات سنوية واضحة؟", ["لا","اهداف عامة","اهداف واضحة مبنية على بيانات"]],
    ["هل يتم توزيع الاهداف على مستوى الافراد؟", ["لا","جزئياً","نعم وبالكامل"]],
    ["هل يوجد نظام حوافز واضح للمبيعات؟", ["لا","محدود وغير منتظم","نظام حوافز فعال ومعلن"]],
    ["هل يتم متابعة اداء المبيعات دورياً؟", ["لا","بشكل غير منتظم","مراجعات منتظمة اسبوعية او شهرية"]],
    ["هل يوجد نظام CRM لادارة العملاء؟", ["لا يوجد","جداول بسيطة","CRM فعال ومستخدم"]],
  ],
  gov: [
    ["هل يوجد هيكل تنظيمي موثق وواضح؟", ["لا","موجود لكن غير واضح","واضح وموزع على الجميع"]],
    ["هل الصلاحيات محددة لكل مستوى اداري؟", ["لا","جزئياً","محددة بوضوح ومكتوبة"]],
    ["هل القرارات مركزية عند المؤسس؟", ["نعم - كل القرارات عنده","جزئياً - الكبرى فقط","لا - تفويض حقيقي"]],
    ["هل توجد سياسات واجراءات مكتوبة؟", ["لا","جزئياً","موثقة وسارية المفعول"]],
    ["هل يوجد تقييم اداء منتظم للموظفين؟", ["لا","محدود وغير منتظم","نظام تقييم واضح ومطبق"]],
    ["هل توجد خطة تعاقب وظيفي وقيادي؟", ["لا يوجد","في مراحل التفكير","خطة موثقة وجاهزة"]],
  ],
  ops: [
    ["هل يوجد ربط واضح بين المبيعات والمالية؟", ["لا","جزئياً","نعم وبشكل كامل"]],
    ["هل يتم متابعة التحصيل بانتظام؟", ["لا","بشكل غير منتظم","نظام متابعة واضح"]],
    ["هل يتم التخطيط للمشتريات بناء على توقعات المبيعات؟", ["لا","احياناً","دائماً وبشكل ممنهج"]],
    ["هل العمليات قادرة على استيعاب زيادة الطلب؟", ["غير قادرة","قدرة محدودة","قادرة وجاهزة"]],
    ["هل يوجد نظام واضح لتقارير الاداء؟", ["لا","محدود","واضح ومنتظم"]],
  ],
  strat: [
    ["هل لدى الشركة استراتيجية نمو واضحة وموثقة؟", ["لا يوجد","رؤية عامة غير مكتوبة","استراتيجية واضحة وموثقة"]],
    ["هل الادارة تعتمد على البيانات في القرارات؟", ["لا - تعتمد على الحدس","جزئياً","نعم وبشكل منتظم"]],
    ["هل يتم مراجعة الاداء دورياً على مستوى القيادة؟", ["لا","احياناً","بانتظام مع توثيق"]],
    ["هل توجد اهداف سنوية واضحة وقابلة للقياس؟", ["لا","عامة وغير قابلة للقياس","واضحة وقابلة للقياس SMART"]],
    ["هل القيادة تستثمر في تطوير الكفاءات الادارية؟", ["لا","بشكل غير منتظم","برنامج تطوير منتظم"]],
  ],
};

const AXES = [
  { id:"sales", ar:"جاهزية المبيعات",       en:"Sales Readiness",        pts:25 },
  { id:"gov",   ar:"الهيكل والحوكمة",        en:"Structure & Governance", pts:30 },
  { id:"ops",   ar:"الكفاءة التشغيلية",      en:"Operational Efficiency", pts:20 },
  { id:"strat", ar:"القيادة والاستراتيجية",  en:"Leadership & Strategy",  pts:25 },
];

const MAT = [
  { min:0,  max:39,  ar:"مرحلة التاسيس",      color:"#C0392B", desc:"الشركة تعمل بشكل تفاعلي. الاولوية بناء الاساسيات قبل اي توسع." },
  { min:40, max:59,  ar:"مرحلة النمو المبكر", color:"#E07B3A", desc:"توجد بنية جزئية لكنها غير منتظمة. الاولوية التوحيد والمأسسة." },
  { min:60, max:79,  ar:"مرحلة التنظيم",      color:"#2980B9", desc:"الشركة شبه جاهزة للتوسع. تحتاج تعزيز عدة محاور." },
  { min:80, max:100, ar:"مرحلة التوسع",        color:"#1A7A4A", desc:"منظومة ناضجة وجاهزة للنمو المتسارع." },
];

const INS = {
  sales: "بناء منظومة مبيعات هيكلية وتحديد مسؤوليات واضحة اولوية عاجلة.",
  gov:   "مركزية القرار تعيق النمو - التفويض الهيكلي ضرورة غير قابلة للتاجيل.",
  ops:   "ضعف الكفاءة التشغيلية سيقيد اي توسع - ابدا بربط المبيعات بالتخطيط.",
  strat: "بدون استراتيجية موثقة النمو يصبح عشوائياً - ضع اطار اهداف SMART الان.",
};

function calcScore(id, answers) {
  const qs = Q[id];
  const ans = answers[id] || {};
  let raw = 0;
  qs.forEach((_, i) => { if (ans[i] === 1) raw++; if (ans[i] === 2) raw += 2; });
  const ax = AXES.find(a => a.id === id);
  return Math.round((raw / (qs.length * 2)) * ax.pts);
}

function getMat(t) { return MAT.find(m => t >= m.min && t <= m.max) || MAT[0]; }
function bColor(p) { return p >= 70 ? "#1A7A4A" : p >= 40 ? C : "#C0392B"; }

function Radar({ scores }) {
  const cx = 150, cy = 145, r = 90, n = scores.length;
  const ang = i => (i / n) * 2 * Math.PI - Math.PI / 2;
  const pt = (i, f) => ({ x: cx + r * f * Math.cos(ang(i)), y: cy + r * f * Math.sin(ang(i)) });
  const poly = pts => pts.map(p => `${p.x},${p.y}`).join(" ");
  const grid = scores.map((_, i) => pt(i, 1));
  const vals = scores.map((a, i) => pt(i, a.s / a.pts));
  return (
    <svg viewBox="0 0 300 290" width="240" height="240">
      {[.25,.5,.75,1].map(f => <polygon key={f} points={poly(scores.map((_,i)=>pt(i,f)))} fill="none" stroke="#e0e6f0" strokeWidth={f===1?1:.5}/>)}
      {scores.map((_,i)=>{ const e=pt(i,1); return <line key={i} x1={cx} y1={cy} x2={e.x} y2={e.y} stroke="#e0e6f0" strokeWidth={.5}/>; })}
      <polygon points={poly(vals)} fill={C} fillOpacity={.18} stroke={C} strokeWidth={1.5}/>
      {vals.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={3.5} fill={C}/>)}
      {scores.map((a,i)=>{ const l=pt(i,1.3); return <text key={i} x={l.x} y={l.y} textAnchor="middle" dominantBaseline="middle" fontSize={9.5} fill="#5a6a8a">{a.ar}</text>; })}
    </svg>
  );
}

export default function App() {
  const [scr, setScr] = useState("intro");
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState({});
  const [info, setInfo] = useState({ name:"", company:"", role:"", size:"", sector:"", years:"", email:"", phone:"" });
  const [infoErr, setInfoErr] = useState({});

  const setField = (k, v) => setInfo(p => ({ ...p, [k]: v }));

  const validateInfo = () => {
    const req = ["name","company","role","size","sector","email"];
    const err = {};
    req.forEach(k => { if (!info[k]) err[k] = true; });
    if (info.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email)) err.email = true;
    setInfoErr(err);
    return Object.keys(err).length === 0;
  };

  const ax = AXES[idx];
  const qs = Q[ax.id];
  const axAns = ans[ax.id] || {};
  const done = qs.every((_, i) => axAns[i] !== undefined);
  const last = idx === AXES.length - 1;
  const prog = Math.round((idx / AXES.length) * 100);

  const scores = AXES.map(a => ({ ...a, s: calcScore(a.id, ans) }));
  const total = scores.reduce((s, a) => s + a.s, 0);
  const mat = getMat(total);

  const pick = (qi, oi) => setAns(prev => ({ ...prev, [ax.id]: { ...(prev[ax.id]||{}), [qi]: oi } }));

  const base = { fontFamily:"'Segoe UI',Tahoma,Arial,sans-serif", background:"#f4f6fb", minHeight:"100vh", direction:"rtl" };

  const Header = () => (
    <>
      <div style={{ background:C, color:"#fff", fontSize:12, padding:"8px 24px", textAlign:"center" }}>
        Roqqi Management Consulting
      </div>
      <div style={{ background:"#fff", borderBottom:"1px solid #e0e6f0", padding:"14px 24px", display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ width:34, height:34, background:C, borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:15 }}>R</div>
        <div>
          <strong style={{ display:"block", fontSize:16, fontWeight:700, color:C }}>ROQQI</strong>
          <span style={{ fontSize:10, color:"#7a8aaa" }}>رُقي الاعمال للاستشارات الادارية</span>
        </div>
      </div>
    </>
  );

  if (scr === "intro") return (
    <div style={base}>
      <Header/>
      <div style={{ maxWidth:720, margin:"0 auto", padding:"28px 16px 60px" }}>
        <div style={{ background:"#fff", border:"1px solid #e0e6f0", borderRadius:6, padding:"32px 36px", textAlign:"center" }}>
          <div style={{ display:"inline-block", background:"#eef1fb", color:C, fontSize:11, fontWeight:600, padding:"4px 14px", borderRadius:3, marginBottom:14, letterSpacing:".06em" }}>NUQTAT TAHAWUL</div>
          <h1 style={{ fontSize:24, fontWeight:700, color:"#1a1a2e", marginBottom:8 }}>هل شركتك جاهزة للنمو؟</h1>
          <p style={{ fontSize:14, color:"#5a6a8a", lineHeight:1.8, maxWidth:480, margin:"0 auto 24px" }}>اداة تشخيصية للشركات العائلية تقيس نضج اربعة محاور اساسية وتحدد اولويات التطوير. الوقت: ٨–١٠ دقائق.</p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:24 }}>
            {AXES.map(a => (
              <div key={a.id} style={{ background:"#f4f6fb", border:"1px solid #e0e6f0", borderRadius:5, padding:"10px 14px", display:"flex", justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:600, color:"#1a1a2e" }}>{a.ar}</div>
                  <div style={{ fontSize:11, color:"#7a8aaa" }}>{a.en}</div>
                </div>
                <div style={{ fontSize:12, fontWeight:700, color:C }}>{a.pts} نقطة</div>
              </div>
            ))}
          </div>
          <button onClick={()=>setScr("form")} style={{ background:C, color:"#fff", border:"none", borderRadius:4, padding:"12px 32px", fontSize:14, fontWeight:600, cursor:"pointer" }}>ابدأ التقييم الآن</button>
        </div>
      </div>
    </div>
  );

  const inp = (k, ph, type="text") => (
    <input type={type} placeholder={ph} value={info[k]} onChange={e=>setField(k,e.target.value)}
      style={{ width:"100%", padding:"10px 12px", border:`1px solid ${infoErr[k]?"#C0392B":"#e0e6f0"}`, borderRadius:4, fontSize:13, fontFamily:"inherit", color:"#1a1a2e", background: infoErr[k]?"#fff8f8":"#fff", outline:"none" }}/>
  );

  const sel = (k, opts) => (
    <select value={info[k]} onChange={e=>setField(k,e.target.value)}
      style={{ width:"100%", padding:"10px 12px", border:`1px solid ${infoErr[k]?"#C0392B":"#e0e6f0"}`, borderRadius:4, fontSize:13, fontFamily:"inherit", color: info[k]?"#1a1a2e":"#9a9a9a", background: infoErr[k]?"#fff8f8":"#fff", outline:"none" }}>
      {opts.map(([v,l])=><option key={v} value={v} disabled={v===""} style={{color:"#1a1a2e"}}>{l}</option>)}
    </select>
  );

  const label = (txt, req) => (
    <div style={{ fontSize:12, fontWeight:600, color:"#3a4a6a", marginBottom:5 }}>
      {txt}{req && <span style={{ color:C, marginRight:2 }}>*</span>}
    </div>
  );

  if (scr === "form") return (
    <div style={base}>
      <Header/>
      <div style={{ maxWidth:720, margin:"0 auto", padding:"24px 16px 60px" }}>
        <div style={{ background:"#fff", border:"1px solid #e0e6f0", borderRadius:6, padding:"28px 32px" }}>
          <div style={{ marginBottom:24 }}>
            <h2 style={{ fontSize:18, fontWeight:700, color:"#1a1a2e", marginBottom:4 }}>بيانات الشركة</h2>
            <p style={{ fontSize:13, color:"#7a8aaa" }}>يرجى تعبئة المعلومات التالية قبل البدء بالتقييم</p>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px 20px", marginBottom:20 }}>
            <div>
              {label("الاسم الكامل", true)}
              {inp("name","مثال: محمد العمري")}
            </div>
            <div>
              {label("اسم الشركة", true)}
              {inp("company","مثال: مجموعة العمري")}
            </div>
            <div>
              {label("المسمى الوظيفي", true)}
              {sel("role", [
                ["","اختر المسمى..."],
                ["founder","المؤسس / المالك"],
                ["ceo","الرئيس التنفيذي"],
                ["gm","المدير العام"],
                ["director","مدير إداري"],
                ["other","أخرى"],
              ])}
            </div>
            <div>
              {label("قطاع الشركة", true)}
              {sel("sector", [
                ["","اختر القطاع..."],
                ["trade","التجارة والتوزيع"],
                ["real_estate","العقارات"],
                ["contracting","المقاولات"],
                ["manufacturing","التصنيع"],
                ["food","الغذاء والمطاعم"],
                ["services","الخدمات"],
                ["healthcare","الصحة والطب"],
                ["education","التعليم"],
                ["other","أخرى"],
              ])}
            </div>
            <div>
              {label("حجم الشركة (عدد الموظفين)", true)}
              {sel("size", [
                ["","اختر الحجم..."],
                ["1-9","١ - ٩ موظفين"],
                ["10-49","١٠ - ٤٩ موظفاً"],
                ["50-199","٥٠ - ١٩٩ موظفاً"],
                ["200+","٢٠٠ موظف فأكثر"],
              ])}
            </div>
            <div>
              {label("عمر الشركة", true)}
              {sel("years", [
                ["","اختر المدة..."],
                ["<2","أقل من ٢ سنوات"],
                ["2-5","٢ - ٥ سنوات"],
                ["5-10","٥ - ١٠ سنوات"],
                ["10+","أكثر من ١٠ سنوات"],
              ])}
            </div>
            <div>
              {label("البريد الإلكتروني", true)}
              {inp("email","example@company.com","email")}
              {infoErr.email && info.email && <div style={{ fontSize:11, color:"#C0392B", marginTop:4 }}>صيغة البريد غير صحيحة</div>}
            </div>
            <div>
              {label("رقم الجوال")}
              {inp("phone","05XXXXXXXX","tel")}
            </div>
          </div>

          <div style={{ background:"#f4f6fb", border:"1px solid #e0e6f0", borderRadius:5, padding:"12px 16px", marginBottom:24, display:"flex", gap:10, alignItems:"flex-start" }}>
            <div style={{ color:C, fontSize:16, flexShrink:0, marginTop:1 }}>ⓘ</div>
            <p style={{ fontSize:12, color:"#5a6a8a", lineHeight:1.7, margin:0 }}>
              معلوماتك محفوظة وسرية تماماً. ستُستخدم فقط لإعداد تقرير التقييم وتواصل فريق رُقي معك بنتائج مخصصة.
            </p>
          </div>

          {Object.keys(infoErr).length > 0 && (
            <div style={{ background:"#fff8f8", border:"1px solid #f5c1c1", borderRadius:4, padding:"10px 14px", marginBottom:16, fontSize:13, color:"#C0392B" }}>
              يرجى تعبئة جميع الحقول المطلوبة المشار إليها بـ *
            </div>
          )}

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <button onClick={()=>setScr("intro")} style={{ background:"#fff", color:"#7a8aaa", border:"1px solid #e0e6f0", borderRadius:4, padding:"10px 20px", fontSize:13, cursor:"pointer" }}>رجوع</button>
            <button onClick={()=>{ if(validateInfo()) setScr("quiz"); }} style={{ background:C, color:"#fff", border:"none", borderRadius:4, padding:"11px 28px", fontSize:14, fontWeight:600, cursor:"pointer" }}>
              ابدأ التقييم
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (scr === "quiz") return (
    <div style={base}>
      <Header/>
      <div style={{ maxWidth:720, margin:"0 auto", padding:"24px 16px 60px" }}>
        <div style={{ marginBottom:20 }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#7a8aaa", marginBottom:6 }}>
            <span>المحور {idx+1} من {AXES.length}</span><span>{prog}%</span>
          </div>
          <div style={{ height:4, background:"#e0e6f0", borderRadius:2 }}>
            <div style={{ height:"100%", width:`${prog}%`, background:C, borderRadius:2, transition:"width .4s" }}/>
          </div>
        </div>
        <div style={{ background:"#fff", border:"1px solid #e0e6f0", borderRadius:6, padding:"18px 24px", marginBottom:18, display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, background:C, borderRadius:"50%", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, flexShrink:0 }}>{idx+1}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:16, fontWeight:700, color:"#1a1a2e" }}>{ax.ar}</div>
            <div style={{ fontSize:12, color:"#7a8aaa" }}>{ax.en}</div>
          </div>
          <div style={{ background:"#eef1fb", color:C, fontSize:12, fontWeight:700, padding:"4px 12px", borderRadius:3 }}>{ax.pts} نقطة</div>
        </div>
        {qs.map(([q, opts], qi) => (
          <div key={qi} style={{ background:"#fff", border:"1px solid #e0e6f0", borderRadius:6, padding:"18px 20px", marginBottom:12 }}>
            <div style={{ fontSize:14, fontWeight:600, color:"#1a1a2e", marginBottom:12, lineHeight:1.7 }}>
              <span style={{ color:C, marginLeft:6 }}>{qi+1}.</span>{q}
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
              {opts.map((opt, oi) => {
                const sel = axAns[qi] === oi;
                return (
                  <button key={oi} onClick={()=>pick(qi,oi)} style={{ textAlign:"right", padding:"10px 14px", borderRadius:4, border: sel ? `1.5px solid ${C}` : "1px solid #e0e6f0", background: sel ? C : "#f9fafc", color: sel ? "#fff" : "#3a4a6a", fontSize:13, cursor:"pointer", fontFamily:"inherit", fontWeight: sel ? 600 : 400 }}>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:20 }}>
          {idx > 0
            ? <button onClick={()=>setIdx(i=>i-1)} style={{ background:"#fff", color:C, border:`1.5px solid ${C}`, borderRadius:4, padding:"10px 22px", fontSize:13, fontWeight:600, cursor:"pointer" }}>السابق</button>
            : <span/>}
          <span style={{ fontSize:12, color:"#7a8aaa" }}>{done ? "جاهز للانتقال" : ""}</span>
          <button disabled={!done} onClick={()=>{ last ? setScr("results") : setIdx(i=>i+1); }}
            style={{ background: done ? C : "#b0bcd8", color:"#fff", border:"none", borderRadius:4, padding:"10px 24px", fontSize:13, fontWeight:600, cursor: done ? "pointer" : "not-allowed" }}>
            {last ? "عرض النتائج" : "المحور التالي"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={base}>
      <Header/>
      <div style={{ maxWidth:720, margin:"0 auto", padding:"24px 16px 60px" }}>
        <div style={{ background:C, color:"#fff", borderRadius:6, padding:"32px", textAlign:"center", marginBottom:20 }}>
          <div style={{ fontSize:60, fontWeight:700, lineHeight:1 }}>{total}</div>
          <div style={{ fontSize:13, opacity:.7, marginBottom:12 }}>من 100 نقطة</div>
          <div style={{ display:"inline-block", background:"rgba(255,255,255,.2)", border:"1px solid rgba(255,255,255,.3)", borderRadius:3, padding:"5px 18px", fontSize:13, fontWeight:700, marginBottom:10 }}>{mat.ar}</div>
          <div style={{ fontSize:13, opacity:.8, maxWidth:400, margin:"0 auto", lineHeight:1.7 }}>{mat.desc}</div>
        </div>
        <div style={{ background:"#fff", border:"1px solid #e0e6f0", borderRadius:6, padding:20, marginBottom:20, display:"flex", justifyContent:"center" }}>
          <Radar scores={scores}/>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
          {scores.map(a => {
            const p = Math.round((a.s / a.pts) * 100);
            return (
              <div key={a.id} style={{ background:"#fff", border:"1px solid #e0e6f0", borderRadius:6, padding:"16px 18px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:"#1a1a2e" }}>{a.ar}</div>
                    <div style={{ fontSize:11, color:"#7a8aaa" }}>{a.en}</div>
                  </div>
                  <div style={{ textAlign:"left" }}>
                    <div style={{ fontSize:18, fontWeight:700, color:C }}>{a.s}</div>
                    <div style={{ fontSize:11, color:"#7a8aaa" }}>/ {a.pts}</div>
                  </div>
                </div>
                <div style={{ height:5, background:"#e0e6f0", borderRadius:3 }}>
                  <div style={{ height:"100%", width:`${p}%`, background:bColor(p), borderRadius:3 }}/>
                </div>
                {p < 50 && <div style={{ marginTop:8, fontSize:11, color:"#e07b3a", lineHeight:1.5 }}>{INS[a.id]}</div>}
              </div>
            );
          })}
        </div>
        <div style={{ background:"#fff", border:"1px solid #e0e6f0", borderRadius:6, padding:"18px 20px", textAlign:"center" }}>
          <p style={{ fontSize:13, color:"#5a6a8a", marginBottom:14, lineHeight:1.7 }}>تواصل مع فريق رُقي للاستشارات الادارية للحصول على خطة تطوير مخصصة بناء على نتيجة تقييمك.</p>
          <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
            <button onClick={()=>window.open("mailto:info@roqqi.sa")} style={{ background:C, color:"#fff", border:"none", borderRadius:4, padding:"11px 28px", fontSize:13, fontWeight:600, cursor:"pointer" }}>تواصل معنا</button>
            <button onClick={()=>{ setScr("intro"); setIdx(0); setAns({}); }} style={{ background:"#fff", color:C, border:`1.5px solid ${C}`, borderRadius:4, padding:"10px 22px", fontSize:13, fontWeight:600, cursor:"pointer" }}>اعادة التقييم</button>
          </div>
        </div>
      </div>
    </div>
  );
}