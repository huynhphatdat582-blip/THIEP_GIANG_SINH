import{r as z,c as L,R as n,a as g}from"./index-BQqkb7dt.js";var w=z();const C=["🎄 Chúc bạn một mùa Giáng sinh an lành, hạnh phúc và tràn đầy yêu thương!","🎁 Mong rằng mọi điều ước của bạn sẽ trở thành hiện thực!","✨ Chúc bạn luôn vui vẻ, may mắn và gặp thật nhiều điều tốt đẹp!","❤️ Giáng sinh này, mong bạn luôn được yêu thương và trân trọng!","🌟 Chúc bạn có một mùa Noel thật ấm áp bên những người thân yêu!","❄️ Mong mọi muộn phiền sẽ tan biến, nhường chỗ cho những điều tuyệt vời!","🎅 Ông già Noel gửi đến bạn một món quà đặc biệt: Hạnh phúc!","💖 Chúc bạn luôn mỉm cười, vì nụ cười của bạn rất đẹp!","🕯️ Mong ánh nến đêm Noel sưởi ấm trái tim và soi sáng những ước mơ của bạn.","🌙 Chúc bạn có những đêm ngủ thật ngon và những buổi sáng tràn đầy hy vọng.","🎀 Mong mỗi ngày sắp tới đều mang đến một lý do để bạn mỉm cười.","💫 Chúc những nỗ lực thầm lặng của bạn được đền đáp bằng những thành quả xứng đáng.","☃️ Mong bạn tìm thấy bình yên ngay cả trong những ngày bận rộn nhất.","🔔 Tiếng chuông Noel mang đến niềm vui, sức khỏe và thật nhiều may mắn cho bạn!","🌲 Chúc bạn đủ dũng cảm theo đuổi điều mình yêu và đủ kiên nhẫn để chờ trái ngọt.","🍪 Mong mùa đông này có thật nhiều bánh ngon, những cái ôm và những cuộc trò chuyện ấm áp.","💌 Chúc bạn luôn có một nơi để trở về và những người chân thành để sẻ chia.","⭐ Mong bạn tỏa sáng theo cách riêng, không cần trở thành bất kỳ ai khác.","🧣 Chúc bạn được bao bọc bởi sự dịu dàng trong từng khoảnh khắc của mùa đông.","🌈 Mong năm mới mở ra những cánh cửa mà bạn từng mơ ước bước qua.","🦌 Chúc bạn có một hành trình đầy bất ngờ dễ thương và những kỷ niệm đáng nhớ.","🎶 Mong cuộc sống của bạn luôn ngân vang những giai điệu vui tươi.","🤍 Chúc bạn đủ sức khỏe để làm những điều mình thích và thời gian cho người mình thương.","🎉 Mong những khó khăn của năm cũ trở thành sức mạnh cho hành trình mới.","🌻 Chúc bạn giữ được sự hồn nhiên, lòng tốt và niềm tin vào những điều đẹp đẽ.","🍀 Mong may mắn ghé thăm bạn thường xuyên hơn cả những bông tuyết mùa đông.","🏡 Chúc gia đình bạn luôn sum vầy, bình an và đầy ắp tiếng cười.","🌠 Mong những ước mơ nhỏ bé hôm nay sẽ trở thành kỳ tích của ngày mai.","🎊 Chúc bạn một năm mới nhiều cơ hội, ít lo âu và thật nhiều niềm vui.","🫶 Mong bạn biết rằng sự hiện diện của bạn là một món quà quý giá.","☕ Chúc bạn có đủ những phút giây chậm rãi để tận hưởng cuộc sống.","💝 Mong bạn được nhận lại tất cả sự tử tế mà bạn đã trao đi.","🕊️ Chúc trái tim bạn luôn thanh thản, dù thế giới ngoài kia có đổi thay.","✨ Mong mỗi bước chân của bạn đều đưa bạn gần hơn với phiên bản mình mong muốn.","🎇 Chúc đêm Giáng sinh rực rỡ và một năm mới ngập tràn những khởi đầu tốt đẹp!","🎄 Hãy dành một điều ước cho chính mình hôm nay. Chúc bạn sớm chạm tới điều ước ấy!"],q=[[222,322,70,74,0,!0],[116,381,66,72,10],[277,505,65,67,0,!0],[76,559,70,72,0,!0],[181,549,67,70,-5],[132,715,69,72,7],[224,712,48,49,0,!0],[304,667,67,72,-12],[70,860,68,72,-6],[232,879,66,71,3],[345,831,66,71,-12]];async function G(m){if(!m.type.startsWith("image/")||m.size>20*1024*1024)throw Error("Chọn ảnh tối đa 20 MB mỗi tệp.");const h=URL.createObjectURL(m),t=new Image;try{t.src=h,await t.decode();const c=t.naturalWidth,a=t.naturalHeight,i=Math.min(c,a),e=document.createElement("canvas");return e.width=256,e.height=256,e.getContext("2d").drawImage(t,(c-i)/2,(a-i)/2,i,i,0,0,256,256),e.toDataURL("image/jpeg",.9)}catch{throw Error("Không đọc được ảnh. Hãy thử JPG hoặc PNG.")}finally{t.removeAttribute("src"),URL.revokeObjectURL(h)}}function T({wish:m,onClose:h,onSound:t}){const[c,a]=g.useState(""),[i,e]=g.useState(""),[s,k]=g.useState([]),[u,v]=g.useState(!1),[f,p]=g.useState(""),x=g.useRef(null),d=g.useRef(!0),b=s.length>0;g.useEffect(()=>{const r=o=>{o.key==="Escape"&&h()};return window.addEventListener("keydown",r),()=>{d.current=!1,window.removeEventListener("keydown",r)}},[h]);async function N(r){const o=Array.from(r.target.files);if(r.target.value="",!(!o.length||!c.trim()||u)){if(o.length>11){p("Chỉ chọn tối đa 11 ảnh.");return}v(!0),p("");try{const l=[];for(const y of o)if(l.push(await G(y)),!d.current)return;k(l),t==null||t()}catch(l){d.current&&p(l.message)}finally{d.current&&v(!1)}}}return n.createElement("div",{className:"rc-overlay"},n.createElement("style",null,`
        @media (pointer: coarse),
               (max-width: 650px),
               (max-height: 500px) {

          .rc-overlay {
            padding: 10px;
            overflow: auto;
          }

          .rc-dialog {
            width: min(
              100%,
              calc(75dvh - 18px),
              620px
            );

            filter: none;
          }

          .rc-close {
            width: 44px;
            height: 44px;
            right: 5px;
            top: 5px;
          }

          .rc-edit {
            width: min(100%, 400px);
            margin: auto;
          }

          .rc-edit .rc-art {
            aspect-ratio: auto;
            padding: 56px 7% 26px;
            box-sizing: border-box;
          }

          .rc-edit .rc-bg {
            opacity: 0.15;
            object-fit: cover;
          }

          .rc-edit .rc-message {
            position: relative;
            inset: auto;
            width: 100%;
            height: auto;
            gap: 10px;
          }

          .rc-edit .rc-name {
            font-size: 14px;
            gap: 4px;
          }

          .rc-edit input,
          .rc-edit .rc-pick {
            font-size: 16px;
            min-height: 44px;
            padding: 8px 12px;
          }

          .rc-edit .rc-pick {
            width: 100%;
          }

          .rc-edit small {
            font-size: 13px;
          }

          .rc-letter > * {
            flex: none;
          }

          .rc-letter p,
          .rc-letter .rc-to,
          .rc-sign {
            font-size: max(12px, 3.2cqw);
            line-height: 1.4;
          }
        }
      `),n.createElement("section",{className:b?"rc-dialog":"rc-dialog rc-edit",role:"dialog","aria-modal":"true","aria-label":"Thiệp Giáng sinh"},n.createElement("button",{autoFocus:!0,className:"rc-close",onClick:h,"aria-label":"Đóng thiệp"},"×"),n.createElement("div",{className:"rc-art"},n.createElement("img",{className:"rc-bg",src:"./images/card.webp",alt:""}),b&&q.map(([r,o,l,y,M,R],E)=>n.createElement("div",{key:E,className:"rc-slot",style:{left:r/864*100+"%",top:o/1152*100+"%",width:l/864*100+"%",height:y/1152*100+"%",transform:"translate(-50%,-50%) rotate("+M+"deg)",borderRadius:R?"50%":"2%"}},n.createElement("img",{src:s[E%s.length],alt:""}))),n.createElement("div",{className:"rc-message"},b?n.createElement("div",{className:"rc-reveal rc-letter"},n.createElement("strong",{className:"rc-to"},"Gửi đến ",c.trim().normalize(),","),n.createElement("p",null,m.normalize()),i.trim()&&n.createElement("div",{className:"rc-sign"},"Thân gửi,",n.createElement("br",null),i.trim().normalize())):n.createElement(n.Fragment,null,n.createElement("label",{className:"rc-name"},"Người nhận",n.createElement("input",{required:!0,maxLength:40,disabled:u,value:c,onChange:r=>a(r.target.value),placeholder:"Tên người nhận"})),n.createElement("label",{className:"rc-name"},"Người gửi (không bắt buộc)",n.createElement("input",{maxLength:40,disabled:u,value:i,onChange:r=>e(r.target.value),placeholder:"Tên người gửi"})),n.createElement("button",{className:"rc-pick",disabled:u||!c.trim(),onClick:()=>x.current.click()},u?"Đang xử lý…":"Chọn ảnh"),n.createElement("small",null,"Chọn từ 1 đến 11 ảnh để mở lời chúc"),f&&n.createElement("small",{role:"alert"},f)))),n.createElement("input",{ref:x,type:"file",accept:"image/*",multiple:!0,hidden:!0,onChange:N})))}function H({onClose:m,onSound:h}){const t=L.createRoot(document.getElementById("react-card-root"));let c=!1,a="";function i(){const e=C.filter(s=>s!==a);a=e[Math.floor(Math.random()*e.length)]||C[0],c&&w.flushSync(()=>t.render(n.createElement(T,{wish:a,onClose:m,onSound:h})))}return{show(){c=!0,i()},hide(e){c=!1,w.flushSync(()=>t.render(null)),e==null||e()},newWish:i,get shown(){return c}}}export{H as createWishUI};
