"use strict";
const $=id=>document.getElementById(id);
const molecules=[
 {id:"glucose",name:"Glucose",modelName:"β-D-glucose",formula:"C₆H₁₂O₆",mass:"180,16 g/mol",type:"Monosaccharide",file:"beta_D_glucose.glb",cid:"5793",bundled:true,icon:"⬡",
  structure:"CHO–(CHOH)₄–CH₂OH (dạng mạch hở)",
  structureNote:"Trong dung dịch, glucose chủ yếu tồn tại ở dạng vòng. Mô hình kèm theo biểu diễn β-D-glucopyranose: nhóm OH ở C1 cùng phía với nhóm CH₂OH gắn tại C5.",
  knowledge:["Có nhiều nhóm –OH; dạng mạch hở chứa nhóm aldehyde –CHO.","Glucose có tính chất của polyalcohol và có phản ứng tráng bạc.","Có thể tồn tại dưới dạng mạch hở và dạng vòng α, β."],
  focus:"Quan sát vòng sáu cạnh chứa một nguyên tử oxygen. Phân biệt OH ở carbon anomer (C1) với các nhóm OH khác.",
  quiz:[
   {q:"Mô hình β-D-glucose đính kèm thuộc dạng cấu trúc nào?",a:["Mạch hở","Vòng sáu cạnh chứa oxygen","Vòng năm cạnh chỉ gồm carbon","Vòng thơm"],c:1,e:"β-D-glucopyranose có vòng sáu cạnh gồm năm carbon và một oxygen."},
   {q:"Ở dạng mạch hở, glucose chứa nhóm chức carbonyl nào?",a:["Ester","Ketone","Aldehyde","Amide"],c:2,e:"Dạng mạch hở của glucose chứa nhóm aldehyde (–CHO) ở C1."},
   {q:"Ở điều kiện thích hợp, glucose có phản ứng tráng bạc vì sao?",a:["Các nhóm –OH đều bị oxi hóa","Có thể chuyển sang dạng mạch hở chứa –CHO","Chỉ vì có sáu nguyên tử carbon","Không có nhóm chức nào"],c:1,e:"Cân bằng giữa dạng vòng và dạng mạch hở cho phép nhóm aldehyde tham gia phản ứng oxi hóa–khử."}
  ]},
 {id:"fructose",name:"Fructose",modelName:"β-D-fructofuranose",formula:"C₆H₁₂O₆",mass:"180,16 g/mol",type:"Monosaccharide",file:"fructose.glb",cid:"439709",bundled:false,icon:"⬠",
  structure:"CH₂OH–CO–(CHOH)₃–CH₂OH (dạng mạch hở)",
  structureNote:"Fructose có các dạng vòng và mạch hở trong dung dịch. Mô hình dự kiến là β-D-fructofuranose, vòng năm cạnh, theo PubChem CID 439709.",
  knowledge:["Là đồng phân cấu tạo của glucose, có công thức C₆H₁₂O₆.","Dạng mạch hở chứa nhóm ketone và nhiều nhóm hydroxy.","Trong môi trường kiềm của phép thử tráng bạc, fructose có thể chuyển hóa thành aldose nên cho phản ứng dương tính."],
  focus:"So sánh vị trí nhóm carbonyl của fructose dạng mạch hở với glucose. Ở dạng furanose, vòng có bốn carbon và một oxygen.",
  quiz:[
   {q:"Fructose và glucose có mối quan hệ nào?",a:["Đồng phân cấu tạo","Cùng một chất","Đồng đẳng","Hai nguyên tố khác nhau"],c:0,e:"Cả hai có cùng công thức C₆H₁₂O₆ nhưng khác cấu tạo ở dạng mạch hở."},
   {q:"Dạng mạch hở của fructose thuộc loại hợp chất nào?",a:["Ester","Aldehyde","Amide","Ketone đa chức hydroxy"],c:3,e:"Fructose mạch hở có nhóm ketone tại C2 và nhiều nhóm –OH."},
   {q:"Vì sao fructose vẫn có thể cho phản ứng tráng bạc?",a:["Fructose ban đầu là aldehyde","Có thể chuyển hóa thành aldose trong môi trường kiềm","Vì có liên kết ester","Vì là disaccharide"],c:1,e:"Trong môi trường kiềm, fructose có thể chuyển hóa qua dạng enediol thành các aldose, tạo kết quả dương tính."}
  ]},
 {id:"saccharose",name:"Saccharose",modelName:"Saccharose",formula:"C₁₂H₂₂O₁₁",mass:"342,30 g/mol",type:"Disaccharide",file:"saccharose.glb",cid:"5988",bundled:false,icon:"⬡⬠",
  structure:"α-D-Glcp-(1↔2)-β-D-Fruf",
  structureNote:"Ký hiệu cấu trúc rút gọn: gốc α-D-glucopyranose liên kết với gốc β-D-fructofuranose qua C1 của glucose và C2 của fructose.",
  knowledge:["Gồm một đơn vị glucose và một đơn vị fructose liên kết glycoside.","Cả hai carbon anomer đều tham gia liên kết glycoside, nên saccharose là đường không khử.","Thủy phân hoàn toàn 1 mol saccharose tạo 1 mol glucose và 1 mol fructose."],
  focus:"Xác định cầu oxygen liên kết hai vòng. So sánh kích thước vòng glucose (6 cạnh) và vòng fructose (5 cạnh).",
  quiz:[
   {q:"Saccharose được tạo bởi hai đơn vị monosaccharide nào?",a:["Hai glucose","Glucose và fructose","Hai fructose","Glucose và galactose"],c:1,e:"Saccharose là disaccharide gồm một đơn vị α-D-glucose và một đơn vị β-D-fructose."},
   {q:"Thủy phân hoàn toàn 1 mol saccharose tạo bao nhiêu mol monosaccharide?",a:["1 mol","3 mol","2 mol","4 mol"],c:2,e:"Sản phẩm gồm 1 mol glucose và 1 mol fructose, tổng cộng 2 mol monosaccharide."},
   {q:"Vì sao saccharose không có phản ứng tráng bạc trực tiếp?",a:["Không có nguyên tử oxygen","Không tan trong nước","Là hydrocarbon","Hai carbon anomer đều tham gia liên kết glycoside"],c:3,e:"Hai carbon anomer bị khóa trong liên kết glycoside nên saccharose không có đầu hemiacetal/hemiketal tự do."}
  ]}
];
const gradeData={
 10:{summary:"Kiến thức nền · Nguyên tử và liên kết hóa học",context:"Vận dụng kiến thức về nguyên tố, hóa trị và liên kết cộng hóa trị để quan sát ba phân tử.",title:"Liên hệ Hóa học 10",focus:"Nhận biết carbon, hydrogen và oxygen theo màu; quan sát mỗi nguyên tử tạo các liên kết cộng hóa trị. Đây là nội dung liên hệ, không thay thế chủ đề theo SGK.",quiz:[
 {q:"Các quả cầu màu đỏ trong mô hình đại diện nguyên tố nào?",a:["Carbon","Hydrogen","Oxygen","Nitrogen"],c:2,e:"Quy ước đang dùng: carbon xám, hydrogen trắng, oxygen đỏ."},
 {q:"Một liên kết đơn C–O trong mô hình là loại liên kết nào?",a:["Liên kết ion","Liên kết cộng hóa trị có cực","Liên kết kim loại","Liên kết hydrogen giữa hai phân tử"],c:1,e:"C và O dùng chung electron; O có độ âm điện lớn hơn C, nên liên kết C–O phân cực."},
 {q:"Trong các cấu tạo hữu cơ trung hòa thông thường, carbon có tổng bậc liên kết bằng bao nhiêu?",a:["1","2","3","4"],c:3,e:"Carbon thường có hóa trị IV. Cần tính cả bậc của liên kết đôi hoặc ba nếu có."}
 ]},
 11:{summary:"Kiến thức nền · Hợp chất hữu cơ và nhóm chức",context:"Liên hệ cấu tạo hợp chất hữu cơ và nhóm chức chứa oxygen với những phân tử ở Hóa học 12.",title:"Liên hệ Hóa học 11",focus:"Tìm các nhóm –OH và liên hệ chúng với kiến thức alcohol; so sánh nhóm aldehyde và ketone ở công thức mạch hở. Nội dung này giúp chuẩn bị cho carbohydrate ở Hóa 12.",quiz:[
 {q:"Nhóm chức đặc trưng của alcohol là nhóm nào?",a:["–OH gắn với carbon no","–CHO","–COOH","–COO–"],c:0,e:"Alcohol có nhóm hydroxy (–OH) gắn với nguyên tử carbon no."},
 {q:"Nhóm –CHO thuộc loại nhóm chức nào?",a:["Ketone","Aldehyde","Ester","Amine"],c:1,e:"–CHO là nhóm aldehyde, trong đó carbon carbonyl gắn với một hydrogen."},
 {q:"Công thức CH₃–CO–CH₃ chứa nhóm chức nào?",a:["Alcohol","Carboxylic acid","Ketone","Aldehyde"],c:2,e:"Nhóm carbonyl nằm giữa hai nhóm carbon, đặc trưng cho ketone."}
 ]},
 12:{summary:"Carbohydrate · Glucose, fructose và saccharose",context:"Chọn phân tử để quan sát và tìm hiểu.",title:"Góc quan sát"}
};
const viewer=$("model-viewer"), canvas=$("fallback-canvas"), ctx=canvas.getContext("2d");
let selected=molecules[0], grade=12, ticket=0, current=null, activeView="none";
let libraryState="loading", rotate=!matchMedia("(prefers-reduced-motion: reduce)").matches;
let quizIndex=0, quizFinished=false;
const quizAnswers=new Map(), localModels=new Map(), availability=new Map(molecules.map(m=>[m.id,m.bundled?true:null]));
const fallback={atoms:[],bonds:[],yaw:.5,pitch:.3,zoom:1,center:[0,0,0],radius:1,ready:false};
const show=(el,value)=>el.classList.toggle("hidden",!value);
function status(text,warn=false){$("model-status").textContent=text;$("model-status").classList.toggle("warn",warn);}
function placeholder(title,desc){activeView="none";show(viewer,false);show(canvas,false);show($("stage-placeholder"),true);show($("stage-tag"),false);$("stage-placeholder").querySelector("h3").textContent=title;$("stage-placeholder").querySelector("p").textContent=desc;$("mode-label").textContent="3D";setControls(false);}
function setControls(ok){
 for(const id of ["zoom-out","zoom-in","reset-view","rotate-toggle"]) $(id).disabled=!ok;
 $("rotate-toggle").setAttribute("aria-pressed",String(rotate));$("rotate-toggle").classList.toggle("active",rotate);
 $("ar-btn").disabled=!(ok&&activeView==="model-viewer"&&current&&!current.local&&viewer.canActivateAR);
}
function renderCards(){
 const container=$("molecule-list");container.replaceChildren();
 molecules.forEach(m=>{
  const el=document.createElement("button");el.type="button";el.className="molecule-card"+(m.id===selected.id?" selected":"");
  el.dataset.molecule=m.id;el.setAttribute("aria-pressed",String(m.id===selected.id));
  const icon=document.createElement("span");icon.className="molecular-icon";icon.setAttribute("aria-hidden","true");icon.textContent=m.icon;
  const body=document.createElement("div");const title=document.createElement("b");title.textContent=m.name;
  const formula=document.createElement("small");formula.textContent=m.formula;
  const ready=localModels.has(m.id)||availability.get(m.id);
  const state=document.createElement("span");state.className="asset-state"+(ready?" ready":"");state.textContent=ready?"Có mô hình 3D":availability.get(m.id)===null?"Chọn để kiểm tra":"Chờ bổ sung GLB";
  body.append(title,formula,state);el.append(icon,body);el.addEventListener("click",()=>select(m));container.append(el);
 });
}
function renderInfo(){
 const g=gradeData[grade];
 $("grade-summary").textContent=g.summary;$("library-context").textContent=g.context;
 $("viewer-title").textContent=selected.modelName;$("info-title").textContent=selected.name;
 $("molecule-type").textContent=selected.type;$("formula").textContent=selected.formula;$("mass").textContent=selected.mass;
 $("structure").textContent=selected.structure;$("structure-note").textContent=selected.structureNote;
 $("knowledge").replaceChildren(...selected.knowledge.map(k=>{const li=document.createElement("li");li.textContent=k;return li;}));
 $("focus-title").textContent=g.title;$("focus").textContent=grade===12?selected.focus:g.focus;
 $("chemical-source").href="https://pubchem.ncbi.nlm.nih.gov/compound/"+selected.cid;
 $("quiz-context").textContent=grade===12?"Câu hỏi về "+selected.name+".":g.summary+" · Câu hỏi nền tảng.";
 for(const btn of document.querySelectorAll(".grade")){const yes=Number(btn.dataset.grade)===grade;btn.classList.toggle("active",yes);btn.setAttribute("aria-pressed",String(yes));}
}
function parseGLB(buffer){
 const v=new DataView(buffer);
 if(buffer.byteLength<20||v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==buffer.byteLength)throw new Error("Tệp không phải GLB 2.0 hợp lệ.");
 const jsonLength=v.getUint32(12,true);
 if(v.getUint32(16,true)!==0x4e4f534a||jsonLength>buffer.byteLength-20)throw new Error("GLB thiếu khối JSON hợp lệ.");
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,jsonLength)).trim());
 if(!doc.asset||doc.asset.version!=="2.0"||!Array.isArray(doc.meshes)||!doc.meshes.length)throw new Error("GLB không có mô hình 3D hợp lệ.");
 // Do not accept external file references in a local GLB.
 if((doc.buffers||[]).some(b=>b.uri&&!b.uri.startsWith("data:"))||(doc.images||[]).some(i=>i.uri&&!i.uri.startsWith("data:")))throw new Error("GLB phải tự chứa tài nguyên; không dùng liên kết bên ngoài.");
 return doc;
}
function extractFallback(doc){
 const metadata=(doc.nodes||[]).map(n=>n.extras).find(e=>e&&Array.isArray(e.atoms)&&Array.isArray(e.bonds));
 if(!metadata||metadata.atoms.length>500||metadata.bonds.length>900)return null;
 const atoms=metadata.atoms.map(a=>({id:a.id,element:a.element,xyz:a.xyz}));
 if(!atoms.length||atoms.some(a=>!Array.isArray(a.xyz)||a.xyz.length!==3||a.xyz.some(x=>!Number.isFinite(x))))return null;
 const ids=new Set(atoms.map(a=>a.id));
 if(ids.size!==atoms.length||metadata.bonds.some(b=>!ids.has(b.from)||!ids.has(b.to)))return null;
 return {atoms,bonds:metadata.bonds};
}
function initFallback(data){
 fallback.atoms=data.atoms;fallback.bonds=data.bonds;fallback.center=[0,1,2].map(i=>data.atoms.reduce((s,a)=>s+a.xyz[i],0)/data.atoms.length);
 fallback.radius=Math.max(.1,...data.atoms.map(a=>Math.hypot(...a.xyz.map((v,i)=>v-fallback.center[i]))))+.5;
 fallback.ready=true;fallback.yaw=.5;fallback.pitch=.3;fallback.zoom=1;
}
function displayFallback(){
 if(!current||!current.geometry)return false;
 initFallback(current.geometry);activeView="fallback";show(canvas,true);show(viewer,false);show($("stage-placeholder"),false);show($("stage-tag"),true);
 $("mode-label").textContent="3D dự phòng";setControls(true);draw();
 const msg=libraryState==="loading"?"Đang tải Model Viewer; bạn có thể quan sát bằng chế độ 3D dự phòng.":"Model Viewer chưa khả dụng. Chế độ 3D dự phòng dùng đúng tọa độ trong GLB; AR cần Model Viewer và thiết bị tương thích.";
 status(msg,libraryState!=="loading");return true;
}
function updateARStatus(){
 if(!current||activeView!=="model-viewer")return;
 setControls(true);
 if(current.local)status("Đang xem trước tệp GLB cục bộ. Để mở AR, hãy đưa tệp vào thư mục models và triển khai qua HTTPS.");
 else if(viewer.canActivateAR)status("AR khả dụng. Nhấn Trải nghiệm AR để đặt mô hình vào không gian thực.");
 else status("Thiết bị hoặc trình duyệt chưa hỗ trợ AR ở phiên này. Bạn vẫn có thể xoay và thu phóng mô hình 3D.",true);
}
function useModelViewer(){
 if(!current||libraryState!=="ready")return;
 viewer.setAttribute("alt","Mô hình "+selected.modelName);
 viewer.setAttribute("camera-orbit","35deg 75deg auto");
 viewer.toggleAttribute("auto-rotate",rotate);
 if(viewer.getAttribute("src")!==current.url) viewer.setAttribute("src",current.url);
 // Keep fallback visible while model-viewer prepares its rendering.
 if(!current.geometry){show(viewer,true);show($("stage-placeholder"),false);show($("stage-tag"),false);status("Đang tải mô hình 3D…");}
 else if(activeView==="fallback") {
  // Model-viewer must be laid out while it loads. It is covered by canvas.
  show(viewer,true);viewer.classList.add("loading-viewer");
 }
}
viewer.addEventListener("load",()=>{
 if(!current||viewer.getAttribute("src")!==current.url)return;
 activeView="model-viewer";viewer.classList.remove("loading-viewer");show(viewer,true);show(canvas,false);show($("stage-placeholder"),false);show($("stage-tag"),true);
 $("mode-label").textContent="3D";updateARStatus();setTimeout(updateARStatus,500);setTimeout(updateARStatus,1500);
});
viewer.addEventListener("error",()=>{
 if(!current||viewer.getAttribute("src")!==current.url)return;
 viewer.classList.remove("loading-viewer");if(displayFallback())status("Không thể hiển thị bằng Model Viewer. Đã chuyển về chế độ 3D dự phòng.",true);
 else {placeholder("Không thể hiển thị GLB","Kiểm tra lại tệp và kết nối mạng, hoặc thử một mô hình khác.");status("Model Viewer không đọc được mô hình này.",true);}
});
viewer.addEventListener("ar-status",event=>{
 if(!current||activeView!=="model-viewer")return;
 const state=event.detail?.status;
 if(state==="failed")status("Không mở được phiên AR. Bạn vẫn có thể sử dụng chế độ 3D.",true);
 else if(state==="session-started")status("Phiên AR đã bắt đầu. Hướng camera về một mặt phẳng.");
 else if(state==="object-placed")status("Đã đặt mô hình trong không gian AR.");
 else if(state==="not-presenting")updateARStatus();
});
function updateSource(){
 const local=localModels.has(selected.id);
 $("source-note").textContent=local?"Tệp GLB do người dùng chọn; danh tính và cấu hình cần được kiểm tra.":selected.id==="glucose"?"Nguồn 3D: SDF PubChem CID 5793, do người dùng cung cấp.":"Tệp cần đặt tại models/"+selected.file+" · Nguồn đề xuất: PubChem CID "+selected.cid+".";
 show($("restore-model"),local);
}
async function select(m,force=false){
 if(!force&&current&&selected.id===m.id)return;
 selected=m;const own=++ticket;current=null;fallback.ready=false;viewer.classList.remove("loading-viewer");viewer.removeAttribute("src");
 renderCards();renderInfo();updateSource();quizIndex=0;quizFinished=false;renderQuiz();
 placeholder("Đang chuẩn bị mô hình","Đang kiểm tra tệp GLB trong thư mục models.");status("Đang kiểm tra tệp mô hình…");
 try{
  const local=localModels.get(m.id);let buffer,url;
  if(local){buffer=local.buffer;url=local.url;}
  else {
   url=new URL("./models/"+m.file,document.baseURI).href;
   const response=await fetch(url,{cache:"no-cache"});
   if(!response.ok)throw new Error(response.status===404?"MISSING":"HTTP "+response.status);
   buffer=await response.arrayBuffer();
  }
  const doc=parseGLB(buffer);if(own!==ticket)return;
  current={url,local:!!local,geometry:extractFallback(doc)};availability.set(m.id,true);renderCards();
  if(current.geometry)displayFallback();else {placeholder("Đang tải Model Viewer","Mô hình GLB đã được tìm thấy.");status("Đang chuẩn bị bộ hiển thị 3D…");}
  if(libraryState==="ready")useModelViewer();
  else if(libraryState==="failed"&&!current.geometry){placeholder("Chưa thể hiển thị 3D","Model Viewer chưa tải được. Kiểm tra kết nối Internet.");status("GLB hợp lệ nhưng không có dữ liệu dành cho chế độ dự phòng.",true);}
 } catch(err) {
  if(own!==ticket)return;
  if(!localModels.has(m.id))availability.set(m.id,false);renderCards();updateSource();
  const missing=err.message==="MISSING";
  placeholder(missing?"Chưa có mô hình 3D":"Không tải được mô hình",missing?"Bổ sung tệp "+m.file+" vào thư mục models, hoặc chọn Nạp GLB từ thiết bị.":"Kiểm tra tên tệp, định dạng GLB và đường dẫn. Nếu mở trực tiếp bằng file://, hãy chạy máy chủ web.");
  status(missing?"Chưa có file GLB đã xác minh cho phân tử này. Kiến thức và câu hỏi vẫn có thể sử dụng.":"Không tải được GLB: "+err.message,true);
 }
}
$("model-upload").addEventListener("change",async e=>{
 const file=e.target.files[0];e.target.value="";if(!file)return;
 const m=selected;
 try{
  if(file.size>30*1024*1024)throw new Error("Tệp vượt quá 30 MB; hãy tối ưu mô hình trước khi dùng.");
  const buffer=await file.arrayBuffer();parseGLB(buffer);
  const old=localModels.get(m.id);if(old)URL.revokeObjectURL(old.url);
  localModels.set(m.id,{url:URL.createObjectURL(file),buffer});
  if(selected.id===m.id)select(m,true);else renderCards();
 }catch(error){status("Tệp không được nạp: "+error.message,true);}
});
$("restore-model").addEventListener("click",()=>{
 const local=localModels.get(selected.id);if(local){URL.revokeObjectURL(local.url);localModels.delete(selected.id);}
 select(selected,true);
});
window.addEventListener("pagehide",()=>{for(const data of localModels.values())URL.revokeObjectURL(data.url);});
function startLibrary(){
 let settled=false;
 const fail=()=>{
  if(settled)return;settled=true;libraryState="failed";
  if(current?.geometry){displayFallback();}
  else if(current){placeholder("Model Viewer chưa khả dụng","Kiểm tra kết nối mạng để tải bộ hiển thị 3D.");status("GLB hợp lệ, nhưng không thể khởi chạy Model Viewer.",true);}
 };
 const script=document.createElement("script");script.type="module";script.src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js";script.onerror=fail;document.head.append(script);
 customElements.whenDefined("model-viewer").then(()=>{
  libraryState="ready";settled=true;if(current)useModelViewer();
 });
 setTimeout(fail,9000);
}
function rotateState(value){rotate=value;viewer.toggleAttribute("auto-rotate",rotate);setControls(activeView!=="none");}
function zoom(factor){
 if(activeView==="fallback"){fallback.zoom=Math.max(.5,Math.min(2.6,fallback.zoom*factor));draw();}
 else if(activeView==="model-viewer"){
  try{const orbit=viewer.getCameraOrbit();viewer.cameraOrbit=orbit.theta+"rad "+orbit.phi+"rad "+Math.max(.025,orbit.radius/factor)+"m";}catch(_err){}
 }
}
$("zoom-in").addEventListener("click",()=>zoom(1.19));$("zoom-out").addEventListener("click",()=>zoom(1/1.19));$("rotate-toggle").addEventListener("click",()=>rotateState(!rotate));
$("reset-view").addEventListener("click",()=>{
 fallback.yaw=.5;fallback.pitch=.3;fallback.zoom=1;draw();
 if(activeView==="model-viewer"){viewer.cameraOrbit="35deg 75deg auto";viewer.fieldOfView="auto";viewer.jumpCameraToGoal?.();}
});
$("ar-btn").addEventListener("click",async()=>{
 if(!current||current.local||!viewer.canActivateAR)return updateARStatus();
 try{await viewer.activateAR();}catch(_err){status("Không thể bắt đầu AR. Hãy kiểm tra trình duyệt và thiết bị. Chế độ 3D vẫn hoạt động.",true);}
});
for(const btn of document.querySelectorAll(".grade"))btn.addEventListener("click",()=>{
 grade=Number(btn.dataset.grade);renderInfo();quizIndex=0;quizFinished=false;renderQuiz();
});
// 3D fallback: orthographic projection from exact atom coordinates in GLB extras.
// No coordinates are constructed, inferred, or replaced.
const atomPalette={C:["#a0a7aa","#50575c"],H:["#fff","#d7e0df"],O:["#ff8d85","#bd202b"],N:["#82b3fe","#1759af"]};
const atomRadius={C:.32,H:.22,O:.30,N:.31};
function draw(){
 if(activeView!=="fallback"||!fallback.ready||!ctx)return;
 const bounds=canvas.getBoundingClientRect();if(bounds.width<1||bounds.height<1)return;
 const dpr=Math.min(devicePixelRatio||1,2);const iw=Math.round(bounds.width*dpr),ih=Math.round(bounds.height*dpr);
 if(canvas.width!==iw||canvas.height!==ih){canvas.width=iw;canvas.height=ih;}
 ctx.setTransform(dpr,0,0,dpr,0,0);const w=bounds.width,h=bounds.height;ctx.clearRect(0,0,w,h);
 const scale=Math.min(w,h)*.43/fallback.radius*fallback.zoom;
 const cy=Math.cos(fallback.yaw),sy=Math.sin(fallback.yaw),cp=Math.cos(fallback.pitch),sp=Math.sin(fallback.pitch);
 const project=xyz=>{const [x,y,z]=xyz.map((p,i)=>p-fallback.center[i]);const a=x*cy+z*sy,b=-x*sy+z*cy;const yy=y*cp-b*sp,zz=y*sp+b*cp;return {x:w/2+a*scale,y:h/2-yy*scale,z:zz};};
 const projected=new Map(fallback.atoms.map(a=>[a.id,{...project(a.xyz),element:a.element}]));
 const primitives=[];
 for(const b of fallback.bonds){
  const a=projected.get(b.from),c=projected.get(b.to);if(!a||!c)continue;
  const mid={x:(a.x+c.x)/2,y:(a.y+c.y)/2,z:(a.z+c.z)/2};
  primitives.push({kind:"bond",p:a,q:mid,z:(a.z+mid.z)/2,element:a.element},{kind:"bond",p:mid,q:c,z:(mid.z+c.z)/2,element:c.element});
 }
 for(const a of projected.values())primitives.push({kind:"atom",p:a,z:a.z,element:a.element});
 primitives.sort((a,b)=>a.z-b.z);
 // Subtle ground shadow, orientation-independent.
 ctx.save();ctx.globalAlpha=.13;ctx.fillStyle="#406659";ctx.beginPath();ctx.ellipse(w/2,h*.83,Math.min(w*.25,scale*fallback.radius*.68),h*.035,0,0,Math.PI*2);ctx.fill();ctx.restore();
 for(const p of primitives){
  const color=atomPalette[p.element]||["#aaa","#555"];
  if(p.kind==="bond"){
   ctx.beginPath();ctx.moveTo(p.p.x,p.p.y);ctx.lineTo(p.q.x,p.q.y);ctx.strokeStyle=color[1];ctx.lineWidth=Math.max(2,.21*scale);ctx.lineCap="round";ctx.stroke();
   ctx.beginPath();ctx.moveTo(p.p.x,p.p.y);ctx.lineTo(p.q.x,p.q.y);ctx.strokeStyle=color[0];ctx.lineWidth=Math.max(1,.105*scale);ctx.stroke();
  }else{
   const r=(atomRadius[p.element]||.29)*scale;
   const grad=ctx.createRadialGradient(p.p.x-r*.36,p.p.y-r*.38,r*.08,p.p.x,p.p.y,r);
   grad.addColorStop(0,"#fff");grad.addColorStop(.35,color[0]);grad.addColorStop(1,color[1]);
   ctx.beginPath();ctx.arc(p.p.x,p.p.y,r,0,Math.PI*2);ctx.fillStyle=grad;ctx.fill();ctx.strokeStyle="#17353325";ctx.lineWidth=.8;ctx.stroke();
  }
 }
}
let pointer=null;
canvas.addEventListener("pointerdown",e=>{pointer={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);rotateState(false);});
canvas.addEventListener("pointermove",e=>{if(!pointer||pointer.id!==e.pointerId)return;fallback.yaw+=(e.clientX-pointer.x)*.010;fallback.pitch+=(e.clientY-pointer.y)*.010;fallback.pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,fallback.pitch));pointer.x=e.clientX;pointer.y=e.clientY;draw();});
for(const event of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(event,()=>{pointer=null;});
canvas.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY<0?1.1:1/1.1);},{passive:false});
canvas.addEventListener("keydown",e=>{
 if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-"].includes(e.key))return;
 e.preventDefault();rotateState(false);
 if(e.key==="ArrowLeft")fallback.yaw-=.15;if(e.key==="ArrowRight")fallback.yaw+=.15;
 if(e.key==="ArrowUp")fallback.pitch=Math.max(-Math.PI/2,fallback.pitch-.15);if(e.key==="ArrowDown")fallback.pitch=Math.min(Math.PI/2,fallback.pitch+.15);
 if(e.key==="+")zoom(1.15);if(e.key==="-")zoom(1/1.15);draw();
});
if("ResizeObserver" in window)new ResizeObserver(draw).observe($("model-stage"));
else addEventListener("resize",draw);
let last=0;
function animate(t){
 if(activeView==="fallback"&&rotate&&!pointer){if(last)fallback.yaw+=(Math.min(t-last,50)/1000)*.24;draw();}
 last=t;requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
// Quizzes, with immediate explanations and a session-local score.
function questionSet(){return grade===12?selected.quiz:gradeData[grade].quiz;}
function answers(){const key=grade===12?"12:"+selected.id:String(grade);if(!quizAnswers.has(key))quizAnswers.set(key,{});return quizAnswers.get(key);}
function renderQuiz(){
 const list=questionSet(), a=answers(), count=Object.keys(a).length, correct=list.filter((q,i)=>a[i]===q.c).length;
 $("quiz-score").textContent=correct+"/"+count+" đúng";
 $("quiz-progress-text").textContent=quizFinished?"Đã trả lời "+count+"/"+list.length:"Câu "+(quizIndex+1)+"/"+list.length;
 $("quiz-progress-bar").style.width=(count/list.length*100)+"%";
 const question=list[quizIndex];$("question-text").textContent=quizFinished?(count===list.length?"Kết quả: "+correct+"/"+list.length+" câu đúng":"Đã hoàn thành "+count+"/"+list.length+" câu.") :question.q;
 $("quiz-options").replaceChildren();
 const feedback=$("quiz-feedback");feedback.classList.remove("wrong");show(feedback,false);
 if(quizFinished){feedback.textContent=count===list.length?(correct===list.length?"Rất tốt! Bạn đã trả lời đúng tất cả các câu.":"Hãy xem lại phần giải thích ở các câu chưa đúng, sau đó thử làm lại."):"Bạn có thể quay lại để hoàn thành các câu còn bỏ trống.";show(feedback,true);}
 else {
  question.a.forEach((option,i)=>{
   const b=document.createElement("button");b.type="button";b.className="quiz-option";
   const letter=document.createElement("span");letter.className="opt-letter";letter.textContent="ABCD"[i];
   const text=document.createElement("span");text.textContent=option;b.append(letter,text);
   if(a[quizIndex]!==undefined){b.disabled=true;if(i===question.c)b.classList.add("correct");else if(i===a[quizIndex])b.classList.add("incorrect");}
   b.addEventListener("click",()=>{a[quizIndex]=i;renderQuiz();$("quiz-feedback").setAttribute("tabindex","-1");$("quiz-feedback").focus({preventScroll:true});});
   $("quiz-options").append(b);
  });
  if(a[quizIndex]!==undefined){const correctAnswer=a[quizIndex]===question.c;feedback.textContent=(correctAnswer?"Chính xác! ":"Chưa chính xác. ")+question.e;feedback.classList.toggle("wrong",!correctAnswer);show(feedback,true);}
 }
 $("quiz-prev").disabled=!quizFinished&&quizIndex===0;
 $("quiz-next").textContent=quizFinished?"Làm lại":quizIndex===list.length-1?"Xem kết quả →":"Câu tiếp theo →";
}
$("quiz-prev").addEventListener("click",()=>{if(quizFinished)quizFinished=false;else quizIndex=Math.max(0,quizIndex-1);renderQuiz();});
$("quiz-next").addEventListener("click",()=>{
 if(quizFinished){resetQuiz();return;}if(quizIndex<questionSet().length-1)quizIndex++;else quizFinished=true;renderQuiz();
});
function resetQuiz(){const a=answers();Object.keys(a).forEach(k=>delete a[k]);quizIndex=0;quizFinished=false;renderQuiz();}
$("quiz-reset").addEventListener("click",resetQuiz);
async function checkOtherModels(){
 for(const m of molecules.filter(m=>!m.bundled)){
  try{
   const response=await fetch(new URL("./models/"+m.file,document.baseURI).href,{method:"HEAD",cache:"no-cache"});
   if(availability.get(m.id)===null)availability.set(m.id,response.ok);
  }catch(_err){/* User may still select the molecule to retry. */}
 }
 renderCards();
}
startLibrary();select(selected,true);checkOtherModels();
