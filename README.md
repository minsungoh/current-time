# Timestamp Converter

ISO 8601 형식과 Unix Timestamp(밀리초)를 양방향으로 변환하는 웹 애플리케이션입니다.

## 기술 스택

- **Svelte 4** - 반응형 UI 프레임워크
- **Vite** - 빠른 빌드 도구
- **JavaScript** - 프로그래밍 언어

## 프로젝트 구조

```
src/
├── components/                      # 재사용 가능한 컴포넌트
│   ├── ISO8601ToTimestamp.svelte   # ISO 8601 → Timestamp 변환 (기능 컴포넌트)
│   ├── TimestampToDateTime.svelte  # Timestamp → DateTime 변환 (기능 컴포넌트)
│   ├── Card.svelte                 # 카드 컨테이너 (UI 컴포넌트)
│   ├── InputGroup.svelte           # 입력 그룹 (UI 컴포넌트)
│   ├── ButtonGroup.svelte          # 버튼 그룹 (UI 컴포넌트)
│   ├── ResultDisplay.svelte        # 결과 표시 (UI 컴포넌트)
│   └── InfoBox.svelte              # 정보 박스 (UI 컴포넌트)
├── utils/                           # 유틸리티 함수
│   └── dateUtils.js                # 날짜/시간 변환 로직
├── App.svelte                      # 메인 앱 컴포넌트
├── main.js                         # 엔트리 포인트
└── app.css                         # 글로벌 스타일
```

### 컴포넌트 설명

**기능 컴포넌트 (Feature Components)**
- **ISO8601ToTimestamp.svelte**: ISO 8601 → Timestamp 변환 기능 전체
- **TimestampToDateTime.svelte**: Timestamp → DateTime 변환 기능 전체

**UI 컴포넌트 (UI Components)**
- **Card.svelte**: 공통 카드 컨테이너 래퍼
- **InputGroup.svelte**: 레이블과 입력 필드를 포함하는 그룹
- **ButtonGroup.svelte**: 버튼들을 그룹화하는 컨테이너
- **ResultDisplay.svelte**: 변환 결과를 표시하는 컴포넌트
- **InfoBox.svelte**: 도움말 정보를 표시하는 박스

**유틸리티**
- **dateUtils.js**: 날짜/시간 변환 관련 순수 함수 모음

## 설치 및 실행

### 의존성 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 애플리케이션을 확인할 수 있습니다.

### 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 프로덕션 미리보기

```bash
npm run preview
```

## 주요 기능

### 양방향 변환
- **ISO 8601 → Timestamp**: 날짜/시간을 Unix Timestamp(밀리초)로 변환
- **Timestamp → Local DateTime**: Unix Timestamp를 로컬 시간과 UTC 시간으로 변환

### 편의 기능
- **📅 날짜 피커**: 시각적 달력 UI로 날짜/시간 선택 가능
- **✍️ 텍스트 입력**: ISO 8601 형식 직접 입력 지원
- **부분 입력 자동 완성** - 날짜만 입력해도 나머지를 0으로 패딩
- "현재 시간" 버튼으로 빠른 입력
- 로컬 타임존 자동 감지 및 표시
- 반응형 디자인 (모바일/데스크톱 지원)

## 사용 예시

### ISO 8601 → Timestamp 변환

**방법 1: 날짜 피커 사용 (권장)**
1. "📅 날짜 피커" 탭 클릭
2. 달력 UI에서 날짜와 시간 선택
3. 자동으로 ISO 8601 형식으로 변환되어 미리보기 표시
4. "변환하기" 버튼 클릭하여 Unix Timestamp 생성

**방법 2: 텍스트 입력**
1. "✍️ 텍스트 입력" 탭 클릭
2. ISO 8601 형식으로 직접 입력
   - 완전한 형식: `2026-01-18T10:30:00.000Z`
   - 부분 입력 지원:
     - `2026-01-18` → `2026-01-18T00:00:00.000Z`
     - `2026-01-18T10:30` → `2026-01-18T10:30:00.000Z`
3. "변환하기" 버튼 클릭 또는 Enter 키 입력
4. Unix Timestamp가 화면에 표시됨

### Timestamp → Local DateTime 변환

1. 오른쪽 카드의 입력 필드에 Unix Timestamp(밀리초) 입력
   - 예시: `1737183000000`
2. "변환하기" 버튼 클릭 또는 Enter 키 입력
3. 로컬 시간과 UTC 시간이 모두 표시됨
   - 로컬 시간: 브라우저의 타임존 설정에 따라 자동 변환
   - UTC 시간: 세계 표준시

각 카드의 "현재 시간" 버튼을 클릭하면 현재 시간을 자동으로 입력하고 변환할 수 있습니다.
