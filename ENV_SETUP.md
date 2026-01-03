# 환경 변수 설정 가이드

## API 키 설정 방법

1. 프로젝트 루트 디렉토리에 `.env` 파일을 생성하세요.

2. 다음 내용을 추가하세요:

```
VITE_NASA_API_KEY=your_api_key_here
```

3. `your_api_key_here`를 실제 NASA API 키로 교체하세요.
   - API 키 발급: https://api.nasa.gov/
   - **주의**: API 키는 공개 저장소에 커밋하지 마세요!

## 주의사항

- `.env` 파일은 절대 Git에 커밋하지 마세요 (이미 .gitignore에 추가됨)
- 프로덕션 배포 시 환경 변수를 서버에 설정해야 합니다
- Vite는 `VITE_` 접두사가 붙은 환경 변수만 클라이언트에 노출됩니다

## 로컬 개발

```bash
# .env 파일 생성 후
npm run dev
```

## 프로덕션 빌드

환경 변수가 설정되지 않은 경우, API 키 없이도 기본 기능은 동작합니다 (일부 기능 제한 가능).

