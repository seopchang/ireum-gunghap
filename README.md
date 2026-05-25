# 초호화 눈부신 사진 이름 궁합 테스트

이 레포지터리는 **Netlify**에 바로 배포할 수 있는 **싱글 페이지 웹 앱**입니다.

## ✨ 주요 기능
- 2명의 이름 및 사진 입력 (사진은 화려한 원형/하트 액자 안에 미리보기)
- "운명의 궁합 확인하기" 버튼을 누르면 3초 동안 하트와 랜덤 %가 흐르는 **로딩 애니메이션**
- 0~100% 랜덤 점수와 10가지 **웃긴 구간 멘트**를 표시하는 결과 화면
- **html2canvas** 를 이용해 결과 화면을 PNG 이미지로 캡처하고 바로 다운로드
- Kitsch 스타일의 네온·글리터·그라디언트 디자인과 완전 **반응형** 레이아웃 (데스크탑·모바일)

## 📂 프로젝트 구조
```
이름궁합/
├─ index.html      # 메인 HTML (SEO 메타 포함)
├─ style.css       # 화려한 Kitsch CSS, 네온 글로우, 반응형
├─ script.js       # 로직: 사진 프리뷰, 로딩, 점수·멘트 계산, 이미지 다운로드
└─ README.md       # 현재 파일
```

## 🚀 배포하기 (Netlify)
1. **GitHub** 혹은 **GitLab**에 레포지터리를 푸시합니다.
2. Netlify에 로그인하고 **New site from Git** 를 선택합니다.
3. 레포지터리 URL을 입력하고 **Build command** 를 비워 둡니다 (정적 파일이므로 빌드 필요 없음).
4. **Publish directory** 를 `이름궁합/` 로 설정합니다.
5. **Deploy site** 를 클릭하면 배포가 자동으로 시작됩니다.

> **Tip**: Netlify 설정에서 `Redirect all traffic to index.html` 옵션을 켜면 SPA 라우팅 문제가 없어집니다.

## 🎨 커스텀 테마 (선택 사항)
- `style.css` 의 `background` 그라디언트 색상을 수정해 색조를 바꿀 수 있습니다.
- 버튼, 텍스트, 프레임 색상 역시 CSS 변수(`--primary`, `--accent` 등)를 추가해 직접 조정 가능합니다.

## 📱 모바일 최적화
- `100dvh` 를 이용해 iOS/Android **Safe Area** 를 확보합니다.
- 화면이 스크롤되지 않도록 최대 높이를 제한하고, 모든 요소가 한 화면에 들어오도록 디자인했습니다.

## 🛠️ 로컬 테스트
```powershell
# 현재 폴더에서 간단히 HTTP 서버 실행 (Node.js 필요)
npx -y serve .
# 브라우저에서 http://localhost:5000 열어 확인
```

Enjoy the **glitter‑bomb** style compatibility test and share the result image!
