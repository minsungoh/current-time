# 프로젝트 아키텍처

## 개요

이 프로젝트는 ISO 8601 형식과 Unix Timestamp 간의 양방향 변환을 제공하는 웹 애플리케이션입니다. 컴포넌트 기반 아키텍처를 사용하여 유지보수성과 재사용성을 높였습니다.

## 디렉토리 구조

```
src/
├── components/                      # 컴포넌트
│   ├── ISO8601ToTimestamp.svelte   # ISO 8601 → Timestamp 변환 (기능)
│   ├── TimestampToDateTime.svelte  # Timestamp → DateTime 변환 (기능)
│   ├── Card.svelte                 # 카드 컨테이너 (UI)
│   ├── InputGroup.svelte           # 입력 그룹 (UI)
│   ├── ButtonGroup.svelte          # 버튼 그룹 (UI)
│   ├── ResultDisplay.svelte        # 결과 표시 (UI)
│   └── InfoBox.svelte              # 정보 박스 (UI)
├── utils/                           # 유틸리티 함수
│   └── dateUtils.js                # 날짜/시간 변환 로직
├── App.svelte                      # 루트 컴포넌트
├── main.js                         # 애플리케이션 엔트리 포인트
└── app.css                         # 글로벌 스타일
```

## 컴포넌트 구조

### App.svelte (루트 컴포넌트)
- **역할**: 애플리케이션의 메인 레이아웃과 구조를 정의
- **책임**:
  - 메인 타이틀 및 설명 표시
  - 두 개의 변환 컴포넌트를 그리드 레이아웃으로 배치
  - 반응형 디자인 제공

### 기능 컴포넌트 (Feature Components)

#### ISO8601ToTimestamp.svelte
- **역할**: ISO 8601 형식을 Unix Timestamp로 변환
- **주요 기능**:
  - 텍스트 입력 / 날짜 피커 모드 전환
  - ISO 8601 형식 입력 (부분 입력 지원)
  - 입력값 자동 정규화
  - Unix Timestamp 출력
  - 현재 시간 자동 입력
- **의존성**: 
  - `dateUtils.js`: 비즈니스 로직
  - `Card`, `InputGroup`, `ButtonGroup`, `ResultDisplay`, `InfoBox`: UI 컴포넌트

#### TimestampToDateTime.svelte
- **역할**: Unix Timestamp를 로컬/UTC 시간으로 변환
- **주요 기능**:
  - Unix Timestamp 입력 (밀리초)
  - 로컬 시간 변환 (타임존 포함)
  - UTC 시간 변환
  - 현재 타임스탬프 자동 입력
- **의존성**: 
  - `dateUtils.js`: 비즈니스 로직
  - `Card`, `InputGroup`, `ButtonGroup`, `ResultDisplay`, `InfoBox`: UI 컴포넌트

### UI 컴포넌트 (UI Components)

#### Card.svelte
- **역할**: 공통 카드 컨테이너
- **Props**: `title` (선택적)
- **특징**: 흰색 배경, 그림자, 둥근 모서리

#### InputGroup.svelte
- **역할**: 레이블과 입력 필드를 그룹화
- **Props**: `label`, `id`
- **특징**: 일관된 스타일링, 포커스 효과

#### ButtonGroup.svelte
- **역할**: 버튼들을 그룹화하여 배치
- **특징**: Flexbox 레이아웃, 반응형 (모바일에서 세로 배치)

#### ResultDisplay.svelte
- **역할**: 변환 결과를 애니메이션과 함께 표시
- **Props**: `show`, `label`, `value`, `small`
- **특징**: Fade-in 애니메이션, 모노스페이스 폰트

#### InfoBox.svelte
- **역할**: 도움말 및 정보 표시
- **특징**: 파란색 테마, 왼쪽 보더

## 유틸리티 함수 (dateUtils.js)

모든 날짜/시간 변환 로직을 순수 함수로 분리하여 테스트와 재사용이 용이하도록 구성했습니다.

### 함수 목록

#### `normalizeDateTime(input: string): string`
- 부분 입력을 완전한 ISO 8601 형식으로 보완
- 예시:
  - `2026-01-11` → `2026-01-11T00:00:00.000Z`
  - `2026-01-11T10:30` → `2026-01-11T10:30:00.000Z`

#### `getCurrentISOString(): string`
- 현재 시간을 ISO 8601 형식으로 반환

#### `getCurrentTimestamp(): number`
- 현재 시간을 Unix Timestamp(밀리초)로 반환

#### `timestampToDateTime(timestamp: number): Object`
- Unix Timestamp를 로컬 시간과 UTC 시간으로 변환
- 반환값: `{ localDateTime, utcDateTime }`

#### `isoToTimestamp(isoString: string): number`
- ISO 8601 문자열을 Unix Timestamp(밀리초)로 변환

## 데이터 흐름

### ISO 8601 → Timestamp
```
사용자 입력 (ISO 8601)
    ↓
normalizeDateTime() - 입력값 정규화
    ↓
isoToTimestamp() - Timestamp 변환
    ↓
화면에 결과 표시
```

### Timestamp → DateTime
```
사용자 입력 (Timestamp)
    ↓
timestampToDateTime() - 날짜/시간 변환
    ↓
{ localDateTime, utcDateTime }
    ↓
화면에 결과 표시
```

## 디자인 원칙

### 1. 관심사의 분리 (Separation of Concerns)
- **기능 컴포넌트**: 특정 기능과 비즈니스 로직 담당
- **UI 컴포넌트**: 재사용 가능한 시각적 요소만 담당
- **유틸리티 함수**: 순수 비즈니스 로직 (날짜/시간 변환) 담당

### 2. 단일 책임 원칙 (Single Responsibility Principle)
- 각 기능 컴포넌트는 하나의 변환 기능만 담당
- 각 UI 컴포넌트는 하나의 시각적 요소만 담당
- 각 함수는 하나의 명확한 목적만 가짐

### 3. 재사용성 (Reusability)
- UI 컴포넌트는 프로젝트 전체에서 재사용 가능
- 유틸리티 함수는 독립적으로 재사용 가능
- 순수 함수로 구현하여 테스트와 디버깅이 용이

### 4. 컴포지션 (Composition)
- 복잡한 기능 컴포넌트는 작은 UI 컴포넌트들을 조합하여 구성
- `<Card>`, `<InputGroup>`, `<ButtonGroup>` 등을 조합하여 일관된 UI 생성
- DRY (Don't Repeat Yourself) 원칙 준수

### 5. 확장성 (Scalability)
- 새로운 변환 기능 추가 시 기존 UI 컴포넌트 재사용
- `dateUtils.js`에 새로운 유틸리티 함수 추가 가능
- 일관된 스타일과 동작 유지

## 스타일링 전략

- **컴포넌트 스코프 스타일**: 각 컴포넌트는 자체 스타일을 가짐
- **글로벌 스타일**: `App.svelte`에서 전체 레이아웃 담당
- **반응형 디자인**: Grid와 Media Query를 활용한 모바일 최적화

## 향후 개선 방향

1. **단위 테스트 추가**: `dateUtils.js`의 모든 함수에 대한 테스트 작성
2. **타입 안정성**: TypeScript 도입 검토
3. **추가 변환 기능**: 
   - 초 단위 Timestamp 지원
   - 다양한 날짜 형식 지원 (RFC 2822, 등)
4. **상태 관리**: 필요시 Svelte Store를 활용한 전역 상태 관리
5. **국제화**: 다국어 지원 추가
