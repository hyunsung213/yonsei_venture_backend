# Yonsei Venture Backend

Node.js, Express, MongoDB Atlas, Mongoose 기반의 MVC 백엔드 예제입니다.

## 시작 방법

1. 의존성 설치

```bash
npm install
```

2. 환경 변수 설정

`.env.example`을 참고해서 프로젝트 루트에 `.env` 파일을 생성합니다.

```env
PORT=5000
MONGODB_URI=your-mongodb-atlas-uri
```

3. 개발 서버 실행

```bash
npm run dev
```

## Program 업로드

- `POST /api/programs`
- `PUT /api/programs/:id`

위 두 요청은 `multipart/form-data` 형식으로 보낼 수 있습니다.

- `poster`: png, jpg, jpeg 단일 파일
- `files`: hwp, hwpx, pdf 다중 파일

저장 경로는 다음과 같습니다.

- 포스터: `upload/image/poster`
- 첨부파일: `upload/file`

업로드가 성공하면 `poster_url`, `file_url` 필드에는 저장된 상대 경로가 자동으로 들어갑니다.
업로드가 성공하면 `poster_url`은 문자열 경로로, `file`은 아래 구조로 저장됩니다.

```json
[
  {
    "url": "/upload/file/example.pdf",
    "originalName": "모집안내문.pdf"
  }
]
```

## API 경로

- `GET /api/programs`
- `GET /api/programs/:id`
- `POST /api/programs`
- `PUT /api/programs/:id`
- `DELETE /api/programs/:id`

위 패턴이 `places`, `notices`, `qas`, `registrations`, `rentals`에도 동일하게 적용됩니다.
