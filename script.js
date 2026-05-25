// script.js – Core logic for the 초호화 눈부신 사진 이름 궁합 테스트

// --- Utility Functions ---
function $(selector) {
  return document.querySelector(selector);
}
function createImg(src) {
  const img = document.createElement('img');
  img.src = src;
  return img;
}

// --- Photo Preview Handling ---
function handlePhotoInput(inputEl, previewEl) {
  inputEl.addEventListener('change', () => {
    const file = inputEl.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      previewEl.innerHTML = '';
      previewEl.appendChild(createImg(e.target.result));
      // Store data URL for later result screen
      previewEl.dataset.img = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// Initialize photo inputs
handlePhotoInput($('#photo1'), $('#preview1'));
handlePhotoInput($('#photo2'), $('#preview2'));

// --- Compatibility Calculation & Quote Selection ---
const quotes = [
  { range: [0, 10], text: "서로 숨쉬는 산소조차 아까워하는 움직이는 고소장 조합" },
  { range: [11, 20], text: "전생에 상대방 가마솥에 물 붓고 불 끄고 도망친 원수지간" },
  { range: [21, 30], text: "단톡방에 둘만 남으면 공기가 3초 만에 얼어붙는 어색함의 극치" },
  { range: [31, 40], text: "카톡은 기본 3시간 읽씹하지만 인스타 스토리는 칼같이 훔쳐보는 사이" },
  { range: [41, 50], text: "오늘 급식 메뉴가 제육볶음일 때만 극적으로 동맹 맺는 비즈니스 관계" },
  { range: [51, 60], text: "마주치면 일단 뒤통수나 명치부터 때리고 시작하는 살벌한 우정" },
  { range: [61, 70], text: "상대방 엽사로 이모티콘 만들어서 평생 놀려먹을 생각만 하는 찐친" },
  { range: [71, 80], text: "치킨 시켰을 때 닭다리 하나쯤은 피눈물 흘리며 양보 가능한 깊은 의리" },
  { range: [81, 90], text: "뇌 주파수가 똑같아서 맨날 동시에 똑같은 개소리하는 도플갱어" },
  { range: [91, 100], text: "우주가 억지로 세트 메뉴로 묶어버린 수준, 전생에 부부였음이 확실함" },
];
function getQuoteForScore(score) {
  for (const q of quotes) {
    if (score >= q.range[0] && score <= q.range[1]) return q.text;
  }
  return "";
}

// --- Loading Animation ---
let loadingInterval;
function startLoadingAnimation() {
  const container = $('#percentage-scroll');
  container.innerHTML = '';
  let tick = 0;
  loadingInterval = setInterval(() => {
    const span = document.createElement('span');
    span.textContent = `${Math.floor(Math.random() * 101)}%`;
    container.appendChild(span);
    // keep only recent 5 spans
    if (container.children.length > 5) container.removeChild(container.firstChild);
    tick++;
  }, 150);
}
function stopLoadingAnimation() {
  clearInterval(loadingInterval);
}

// --- Screen Transition Helper ---
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

// --- Main Flow ---
$('#check-btn').addEventListener('click', () => {
  const name1 = $('#name1').value.trim();
  const name2 = $('#name2').value.trim();
  if (!name1 || !name2) {
    alert('두 사람의 이름을 입력해주세요!');
    return;
  }
  // Optional: enforce photo selection, but not required.
  showScreen('#loading-screen');
  startLoadingAnimation();
  // Simulate 3‑second analysis
  setTimeout(() => {
    stopLoadingAnimation();
    const score = Math.floor(Math.random() * 101);
    const quote = getQuoteForScore(score);
    // Populate result screen
    $('#result-perc').textContent = `${name1}님과 ${name2}님의 궁합은 ${score}%`;
    $('#result-quote').textContent = quote;
    // Photos (fallback to placeholder if not set)
    const img1 = $('#preview1').dataset.img || '';
    const img2 = $('#preview2').dataset.img || '';
    const res1 = $('#result-photo1');
    const res2 = $('#result-photo2');
    res1.innerHTML = img1 ? '' : '';
    res2.innerHTML = img2 ? '' : '';
    if (img1) res1.appendChild(createImg(img1));
    if (img2) res2.appendChild(createImg(img2));
    showScreen('#result-screen');
  }, 3000);
});

// --- Share / Download Result as Image ---
$('#download-btn').addEventListener('click', async () => {
  const btn = $('#download-btn');
  const name1 = $('#name1').value.trim() || '우리';
  const name2 = $('#name2').value.trim() || '궁합';

  btn.textContent = '⏳ 이미지 만드는 중…';
  btn.disabled = true;

  try {
    const node = $('#result-content');

    // html2canvas 비호환 스타일 임시 교체
    const origBg          = node.style.background;
    const origBackdrop    = node.style.backdropFilter;
    const origBoxShadow   = node.style.boxShadow;
    node.style.background     = '#1a0033';
    node.style.backdropFilter = 'none';
    node.style.boxShadow      = 'none';

    const quote = $('#result-quote');
    const origQuoteStyle = quote.style.cssText;
    quote.style.cssText = 'color:#fff;font-size:1.2rem;font-weight:bold;margin-top:1rem;line-height:1.6;padding:0.5rem 1rem;';

    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

    const canvas = await html2canvas(node, {
      backgroundColor: '#1a0033',
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      ignoreElements: el => el.id === 'download-btn',
    });

    // 스타일 복원
    node.style.background     = origBg;
    node.style.backdropFilter = origBackdrop;
    node.style.boxShadow      = origBoxShadow;
    quote.style.cssText       = origQuoteStyle;

    const fileName = `궁합_${name1}_${name2}.png`;
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));

    if (!blob) throw new Error('이미지 생성 실패');

    // 모바일 공유 시도
    let shared = false;
    if (navigator.canShare) {
      try {
        const shareFile = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare({ files: [shareFile] })) {
          await navigator.share({ title: `${name1}♥${name2} 궁합!`, files: [shareFile] });
          shared = true;
        }
      } catch (e) {
        if (e.name === 'AbortError') shared = true;
      }
    }
    // PC 또는 공유 실패 시 다운로드
    if (!shared) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 5000);
    }
  } catch (e) {
    alert('이미지 저장 실패: ' + e.message);
  } finally {
    btn.textContent = '📸 이 대박적 궁합 자랑하기 (이미지 저장)';
    btn.disabled = false;
  }
});

// Ensure the app respects safe‑area on mobile
document.documentElement.style.setProperty('height', '100dvh');
