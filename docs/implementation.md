# 설계 및 구현 상세

## 1) 설계 개요
- 목표: Todo 완료를 “성장”으로 표현하는 isometric heatmap MVP
- 핵심 구조:
  - Todo 데이터 → 일자별 완료 수 집계 → isometric 큐브 렌더
  - 색 블록이 아닌 입체(Top/Left/Right 면)로 단계 표현
- 렌더링 원칙:
  - 단일 SVG에서 isometric 좌표 계산 후 polygon 렌더
  - DOM 그리드 회전 방식은 사용하지 않음

## 2) 데이터 모델
- Todo 타입 정의: `todo-demo/src/types.ts`
  - `id`: string
  - `title`: string
  - `createdAt`: string (ISO)
  - `completedAt`: string | null (완료일, null이면 미완료)
  - `dueDate`: string | null
  - `importance`: 'low' | 'medium' | 'high'

## 3) 데이터 흐름
1. 샘플 Todo 로드
   - 파일: `todo-demo/src/data/sampleTodos.ts`
   - `sampleTodos` 배열을 `App`에서 state로 유지
2. Todo → 일자별 집계
   - 파일: `todo-demo/src/data/todoSummary.ts`
   - `buildDailySummaryMap(todos, startDate, totalDays)`
   - 완료일(`completedAt`)을 기준으로 `yyyy-mm-dd` 키에 카운트 누적
3. 집계 → Heatmap 렌더
   - 파일: `todo-demo/src/components/Calendar/Calendar.tsx`
   - 12주 기준 날짜 시퀀스를 만들고
   - 집계 맵에서 완료 수를 조회해 레벨(0~4) 결정

## 4) 렌더링 구조 (isometric)
- 컴포넌트: `todo-demo/src/components/IsoHeatmap/IsoHeatmap.tsx`
- 핵심 알고리즘
  - 그리드 좌표 → isometric 좌표 변환
    - `isoX = (col - row) * (TILE_WIDTH / 2)`
    - `isoY = (col + row) * (TILE_HEIGHT / 2)`
  - 큐브 구성
    - `Top`, `Left`, `Right` 면을 polygon으로 생성
    - 레벨별 높이(`HEIGHTS`)로 입체감 조절
  - 겹침 처리
    - `row + col` 기준으로 정렬하여 렌더 순서 보장
- 스타일: `todo-demo/src/components/IsoHeatmap/IsoHeatmap.css`
  - 면별 색상 분리 + drop-shadow로 깊이감 부여

## 5) 화면 구성
- `App` 구성: `todo-demo/src/App.tsx`
  - Hero/Legend
  - Heatmap (`Calendar`)
  - Todo 리스트 (체크박스 토글)
- 스타일: `todo-demo/src/App.css`, `todo-demo/src/index.css`
  - 전체 톤은 자연 색감(초록/토양 계열)
  - 폰트: Space Grotesk + Fraunces (Google Fonts)

## 6) Todo 리스트 동작
- `App.tsx`에서 `todos` state 관리
- 체크박스 토글 시:
  - 완료 처리: `completedAt = new Date().toISOString()`
  - 미완료 처리: `completedAt = null`
- 완료 변경은 즉시 heatmap에 반영됨

## 7) 확장 포인트
- 백엔드 연결
  - `sampleTodos` 대신 API 데이터 주입
  - `buildDailySummaryMap` 로직을 서버 집계로 대체 가능
- 오브젝트 테마 교체
  - `IsoHeatmap`의 큐브 polygon을
    - 이미지 기반 SVG 심볼 또는 커스텀 오브젝트로 교체 가능
- 기간 확장
  - `Calendar`의 `weeks` 파라미터로 52주(1년) 확장 가능

## 8) 현재 제약
- 데이터 영속화 없음 (새로고침 시 초기화)
- 날짜별 상세 툴팁/편집 UI 없음
- 스트릭/요약 지표 미구현
