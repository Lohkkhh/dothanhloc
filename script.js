// Scroll mượt
function scrollToSearch(){document.querySelector('#search').scrollIntoView({behavior:"smooth"});}

// Search + filter
function searchKeyword(){
    const keyword=document.getElementById('keyword').value.toLowerCase();
    const filter=document.getElementById('filter').value;
    const cards=document.querySelectorAll('.grid-container .card');
    cards.forEach(card=>{
        const type=card.getAttribute('data-type');
        const title=card.querySelector('.overlay h3').innerText.toLowerCase();
        card.style.display=((keyword && !title.includes(keyword)) || (filter!=="all" && filter!==type))?"none":"block";
    });
}

// LIGHTBOX
function openLightbox(card){
    const videoSrc=card.querySelector('video').src;
    const imageSrc=card.querySelector('.overlay img').src;
    const lightbox=document.getElementById('lightbox');
    const lightboxVideo=document.getElementById('lightbox-video');
    const lightboxImage=document.getElementById('lightbox-image');
    lightboxVideo.src=videoSrc;
    lightboxImage.src=imageSrc;
    lightbox.classList.add('show');
    lightboxVideo.play();
}
function closeLightbox(){
    const lightbox=document.getElementById('lightbox');
    const lightboxVideo=document.getElementById('lightbox-video');
    lightboxVideo.pause();
    lightbox.classList.remove('show');
    setTimeout(()=>{lightboxVideo.src="";document.getElementById('lightbox-image').src="";},500);
}

// DARK MODE
const tipsDataFull = [
  {title:"Tưới tiêu thông minh", content:"Sử dụng hệ thống tưới nhỏ giọt để tiết kiệm nước và tăng năng suất."},
  {title:"Bón phân đúng cách", content:"Chia liều bón phân theo giai đoạn sinh trưởng của cây để đạt hiệu quả tối ưu."},
  {title:"Chăm sóc lúa", content:"Kỹ thuật chăm sóc lúa bền vững, phòng trừ sâu bệnh."},
  {title:"Trồng cà chua hữu cơ", content:"Kỹ thuật trồng cà chua hữu cơ, tỉa cành, bón phân đúng cách."},
  {title:"Quản lý sâu bệnh", content:"Theo dõi sâu bệnh thường xuyên và sử dụng biện pháp sinh học để hạn chế thuốc hóa học."},
  {title:"Bảo vệ đất", content:"Luân canh cây trồng để giữ độ phì nhiêu và hạn chế rửa trôi dinh dưỡng."},
  {title:"Sử dụng phân hữu cơ", content:"Ưu tiên phân chuồng, phân xanh để cải tạo đất và tăng sức khỏe cây trồng."},
  {title:"Trồng cây che phủ", content:"Trồng cây che phủ đất giúp chống xói mòn và duy trì độ ẩm."},
  {title:"Tối ưu ánh sáng", content:"Sắp xếp cây trồng đúng khoảng cách để cây nhận đủ ánh sáng, tăng năng suất."},
  {title:"Hạn chế sử dụng thuốc hóa học", content:"Ưu tiên các biện pháp sinh học và cơ học để bảo vệ môi trường."},
];

function searchTips(){
  const query = document.getElementById('tipsSearchInput').value.toLowerCase();
  const resultsDiv = document.getElementById('tipsSearchResults');
  resultsDiv.innerHTML="";
  if(query===""){resultsDiv.innerHTML="<p>Vui lòng nhập từ khóa.</p>"; return;}
  const results = tipsDataFull.filter(item => item.title.toLowerCase().includes(query) || item.content.toLowerCase().includes(query));
  if(results.length===0){resultsDiv.innerHTML="<p>Không tìm thấy mẹo nào.</p>";}
  else{
    results.forEach(item=>{
      const div = document.createElement("div");
      div.style.border="1px solid #ccc";
      div.style.borderRadius="6px";
      div.style.padding="10px";
      div.style.marginBottom="10px";
      div.innerHTML=`<strong>${item.title}</strong><p>${item.content}</p>`;
      resultsDiv.appendChild(div);
    });
  }
}
