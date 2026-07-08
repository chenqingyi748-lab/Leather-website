document.addEventListener('DOMContentLoaded', () => {
  // 1. 平滑滾動導覽 (Smooth Scroll)
  const navLinks = document.querySelectorAll('nav a, .hero-btn');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // 2. 作品集燈箱功能 (Portfolio Modal)
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  
  // 動態建立燈箱 HTML 結構並加入到網頁中
  const modal = document.createElement('div');
  modal.id = 'portfolio-modal';
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.backgroundColor = 'rgba(18, 18, 18, 0.95)';
  modal.style.display = 'none';
  modal.style.justifyContent = 'center';
  modal.style.alignItems = 'center';
  modal.style.zIndex = '1000';
  modal.style.cursor = 'pointer';
  modal.style.padding = '20px';

  const modalContent = document.createElement('div');
  modalContent.className = 'modal-content';
  modalContent.style.maxWidth = '600px';
  modalContent.style.textAlign = 'center';
  modalContent.style.backgroundColor = '#1F1109';
  modalContent.style.padding = '30px';
  modalContent.style.borderRadius = '8px';
  modalContent.style.border = '1px solid #D4AF37';
  modalContent.style.cursor = 'default';

  const modalImg = document.createElement('img');
  modalImg.style.width = '100%';
  modalImg.style.maxHeight = '400px';
  modalImg.style.objectFit = 'cover';
  modalImg.style.borderRadius = '4px';
  modalImg.style.marginBottom = '20px';

  const modalTitle = document.createElement('h3');
  modalTitle.style.color = '#D4AF37';
  modalTitle.style.fontFamily = 'Noto Serif TC, serif';
  modalTitle.style.marginBottom = '15px';

  const modalText = document.createElement('p');
  modalText.style.color = '#F4F1EA';
  modalText.style.lineHeight = '1.6';

  modalContent.appendChild(modalImg);
  modalContent.appendChild(modalTitle);
  modalContent.appendChild(modalText);
  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  // 綁定作品集點擊事件
  portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img').src;
      const title = item.querySelector('h3').innerText;
      const desc = item.getAttribute('data-desc') || '精緻手工皮雕職人作品。';
      
      modalImg.src = img;
      modalTitle.innerText = title;
      modalText.innerText = desc;
      modal.style.display = 'flex';
    });
  });

  // 點擊燈箱空白處關閉
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // 3. 一頁式結帳表單處理 (Form Submission)
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // 取得表單欄位數值
      const product = document.getElementById('product').value;
      const color = document.getElementById('color').value;
      const engraving = document.getElementById('engraving').value;
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const address = document.getElementById('address').value;

      // 格式化訂單通知文字
      const orderSummary = `
【匠人收到您的訂製意向！】
-------------------------
預購商品：${product}
皮革色調：${color}
刻字內容：${engraving}
-------------------------
收件姓名：${name}
聯絡電話：${phone}
送貨地址：${address}
-------------------------
※ 提示：此為 GitHub 靜態頁面模擬。在實際營運時，
此處的 JavaScript 可以直接為您跳轉至 1shop 購物車，
或是將以上資料自動發送至您的 Email / Google 表單！
      `;

      alert(orderSummary);
      orderForm.reset(); // 重設表單
    });
  }
});
