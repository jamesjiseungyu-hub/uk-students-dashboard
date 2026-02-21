# 🇬🇧 영국 유학생 현황 대시보드

HESA 데이터 기반 영국 유학생 현황 분석 인터랙티브 대시보드

## 🚀 로컬 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

## 📦 GitHub Pages 배포

1. GitHub에 `uk-students-dashboard` 리포 생성
2. 아래 명령어 실행:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/본인아이디/uk-students-dashboard.git
git push -u origin main
```

3. GitHub repo → **Settings** → **Pages** → Source를 **GitHub Actions** 선택
4. push하면 자동 빌드 & 배포됨
5. `https://본인아이디.github.io/uk-students-dashboard/` 에서 확인

## 🛠 기술 스택

- React 18 + Vite
- Recharts (차트 라이브러리)
- Tailwind CSS
