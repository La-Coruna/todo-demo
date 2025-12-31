## 1. 프로젝트 개요

- Todo 완료를 “성장”으로 시각화하는 웹/앱
- GitHub 잔디 그래프 구조를 기반으로 한 날짜별 캘린더 히트맵
- 각 날짜 셀은 색 블록이 아닌 isometric/pseudo‑3D 오브젝트로 표현
- 목표는 데이터 분석이 아니라 장기 습관 형성과 감정적 동기 부여

## 2. 프로젝트 목표

- 단기
    - 12주 기준 isometric heatmap MVP 구현
    - Todo 리스트와 heatmap 연결
    - 샘플 데이터 기반으로 동작 확인
- 중기
    - 백엔드 연결 (Todo + 일자별 집계)
    - 셀 오브젝트 이미지(식물 등)로 교체 가능한 구조 확정
    - 월/연 뷰 및 스트릭 요약 UI 확장

## 3. 기술 스택

- Frontend: React + TypeScript
- Build Tool: Vite
- Styling: CSS / CSS Modules
- Visualization: SVG (isometric polygon 렌더)
- Layout: CSS Grid
- Animation: CSS (필요 시 Framer Motion)

## 4. 현재 구현 상태

- isometric heatmap
    - 단일 SVG에서 isometric 좌표로 큐브 렌더
    - 레벨별 높이/색상 분리
    - 날짜 셀 렌더 순서 정렬로 겹침 처리
- Todo 연결
    - Todo 타입 정의
    - 샘플 Todo 목록 존재
    - 완료일(completedAt) 기준 일자별 집계 후 heatmap 반영
- UI
    - 상단 소개 영역 + legend
    - 하단 Todo 리스트(체크박스)로 완료 토글
- 미구현
    - 실제 백엔드 연동
    - 데이터 영속 저장
    - 날짜 선택/편집 UI

## 5. 설계 원칙 / 금기 사항

- 원칙
    - SVG 기반 렌더링 유지
    - isometric/pseudo‑3D 느낌 유지
    - “성장” 서사를 중심으로 시각화 설계
    - 성능/간결성 우선
- 금기
    - 기본 선택지로 Three.js 등 무거운 3D 엔진 사용 금지
    - 색상 블록 중심의 단순 히트맵으로 회귀 금지
    - 데이터 분석 중심 UX로 전환 금지

## 6. Codex에게 기대하는 역할

- 코드 구조 정리 및 리팩터링
- isometric/SVG 렌더링 구현 보완
- Todo ↔ heatmap 데이터 연결 로직 설계
- UI/UX 개선 제안 (감정적 동기 강화 방향)

## 7. Codex 응답 규칙

- 한국어로 간결하게 응답
- SVG/CSS/React 기반 해결책 우선 제안
- 추측 대신 명확한 근거 제시
- 필요 시 “질문 목록”으로 확인 요청
- 단계별 변경사항을 파일 단위로 명시

## 8. 미정이거나 결정이 필요한 사항

- 백엔드 스택 및 API 스펙
- 데이터 저장/동기화 방식 (클라이언트 로컬 vs 서버)
- 셀 오브젝트 최종 테마(식물/도시 등)
- 기간 기본값(12주 vs 1년)

## 질문 목록

- 백엔드 기술 스택과 API 형태는 무엇으로 할까요?
- 데이터 저장 우선순위(로컬 저장 vs 서버 저장)는 어떻게 할까요?
- 셀 오브젝트 테마(식물/섬/도시 등) 확정해도 될까요?
- 기본 뷰 기간은 12주가 맞나요, 1년이 필요하나요?