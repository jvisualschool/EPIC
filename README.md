# EPIC Earth Live | NASA DSCOVR Satellite

우주에서 바라본 지구의 실시간 모습을 제공하는 웹 애플리케이션입니다.

## 🌍 프로젝트 소개

NASA EPIC API를 활용하여 DSCOVR 위성이 촬영한 지구 이미지를 실시간으로 제공하는 프리미엄 웹 애플리케이션입니다. EPIC(Earth Polychromatic Imaging Camera)은 지구에서 약 150만 km 떨어진 라그랑주 L1 지점에서 지구 전체를 촬영하는 특수 카메라입니다.

## ✨ 주요 기능

- **실시간 지구 이미지**: NASA EPIC API를 통한 최신 지구 이미지 제공
- **Enhanced & Natural 모드**: 향상된 이미지와 자연색 이미지 전환
- **고해상도 줌**: 이미지 확대/축소 및 드래그 기능
- **돋보기 기능**: 마우스 호버 시 확대된 이미지 확인
- **슬라이드쇼**: 일일 시퀀스 이미지를 자동 재생
- **타임라인 컨트롤**: 시간 슬라이더를 통한 이미지 탐색
- **이미지 메타데이터**: 촬영 시간, 거리, 좌표 등 상세 정보 표시
- **다국어 지원**: 한국어/영어 전환
- **반응형 디자인**: 모바일 및 데스크톱 최적화

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 모던 스타일링 및 애니메이션
- **JavaScript (ES6+)**: 바닐라 자바스크립트
- **Vite**: 빌드 도구 및 개발 서버
- **Lucide Icons**: 아이콘 라이브러리

## 📡 사용 API

- **NASA EPIC API**: `https://epic.gsfc.nasa.gov/`
- **DSCOVR Satellite**: NOAA의 Deep Space Climate Observatory
- **wsrv.nl**: 이미지 최적화 서비스

## 🚀 시작하기

### 설치

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview
```

### 환경 설정

프로젝트는 NASA EPIC API를 직접 사용하므로 별도의 API 키가 필요하지 않습니다.

## 📁 프로젝트 구조

```
.
├── index.html          # 메인 HTML 파일
├── app.js              # 메인 애플리케이션 로직
├── style.css           # 스타일시트
├── vite.config.js      # Vite 설정
├── package.json        # 프로젝트 의존성
├── dist/               # 빌드 출력 디렉토리
└── screenshot/         # 스크린샷 이미지
```

## 🎯 주요 기능 설명

### Enhanced / Natural 모드
- **Enhanced**: 과학적 분석을 위한 향상된 이미지
- **Natural**: 우리 눈으로 보는 것과 같은 자연색 이미지

### 줌 컨트롤
- 마우스 휠 또는 버튼으로 확대/축소
- 드래그로 이미지 이동
- 초기화 버튼으로 원래 상태로 복원

### 슬라이드쇼
- 일일 시퀀스 이미지를 자동 재생
- 재생 속도 조절 (1x, 2x, 4x)
- 타임라인 슬라이더로 특정 시간 탐색

### 이미지 정보
- 파일명 및 처리 버전
- 지구/태양까지의 거리
- 촬영 일시 및 좌표
- SEV (Sub-Earth View) 각도

## 🌐 배포 정보

- **URL**: https://jvibeschool.org/EPIC/
- **서버**: Apache 웹 서버
- **배포 경로**: 웹 서버 루트 디렉토리

## 📝 EPIC에 대해

### EPIC이란?
EPIC (Earth Polychromatic Imaging Camera)은 NASA와 NOAA가 공동으로 운영하는 DSCOVR 위성에 탑재된 10채널 특수 카메라입니다.

### 주요 특징
- **위치**: 지구-태양 라그랑주 L1 지점 (약 150만 km)
- **해상도**: 2048 x 2048 픽셀
- **촬영 주기**: 60~100분마다
- **파장 범위**: 317nm ~ 780nm (10개 필터)
- **발사일**: 2015년 2월 11일

### 과학적 활용
- 구름 연구 및 기후 예측
- 식물 성장 모니터링
- 오존층 측정
- 에어로졸 분석
- 자외선 측정
- 기후 변화 추적

## 👨‍💻 개발자

**Jinho Jung**  
[JVIBEschool](https://jvibeschool.com/)

## 📄 라이선스

© 2026 JVIBEschool. Powered by NASA EPIC API.

## 🔗 관련 링크

- [NASA EPIC 공식 웹사이트](https://epic.gsfc.nasa.gov/)
- [EPIC 상세 정보](https://epic.gsfc.nasa.gov/about/epic)
- [DSCOVR 위성 정보](https://www.nesdis.noaa.gov/current-satellite-missions/currently-flying/dscovr-deep-space-climate-observatory)

## 🙏 감사의 말

이 프로젝트는 NASA와 NOAA의 EPIC 팀이 제공하는 공개 API를 기반으로 제작되었습니다.  
Image Credit: NASA/NOAA/DSCOVR EPIC Team

