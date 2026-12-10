# 김가은 포트폴리오 Figma → 코드 구현 대상 맵

## 정확한 출처

- Figma file key: `54FQ8cqlkGbx4AbC8oZeeu`
- PC 프레임: `69:118` (`portfolio`), 1920 × 5526px.
- 반드시 구현 직전에 Figma를 다시 읽어 현재 내용/레이어명/이미지와 대조한다.

## 최근 정리된 주요 레이어 / 기능

| Figma 레이어명 | HTML/CSS 역할 | 데이터 / 동작 주의 |
|---|---|---|
| `hero` (`100:633`) | 표지, 제목, 아보카도 | 뷰포트 높이, Darumadrop One, 원본 질감 |
| `about` (`69:129`) | 프로필, 경력, 학력, 스킬 | Pretendard Variable, 원본 자리표시자 |
| `projects` (`69:248`) | 프로젝트 목록 | 공통 article 및 썸네일 |
| `project-mountup` (`69:249`) | 마운트업 | 상세보기, 디자인 시스템 |
| `project-tous-les-jours` (`69:265`) | 뚜레쥬르 | PC에서 썸네일 우측 |
| `project-bringgreen` (`69:279`) | 브링그린 | PC에서 썸네일 좌측 |
| `footer` (`85:421`) | 마무리 표지 | 뷰포트 높이, 원본 문구 유지 |

**중요:** 레이어 패널에서 나열되는 직계 자식 순서는 시각적 페이지 섹션 순서와 다를 수 있으므로, 최종 HTML 섹션 순서는 Figma 캔버스 내 실제 시각적 위→아래 기준으로 확인.

## 프로젝트 공통 구조

`.project` 안에 `.project-thumbnail`과 `.project-content`를 배치한다. 콘텐츠는 제목, 설명, `.project-meta`, `.project-actions` 순서로 작성한다. 주소는 `js/main.js`의 `projectLinks`에 입력한다. Figma 프로토타입에서 프로젝트 목적지는 확인되지 않았다.

## PC 인터랙션

- 적용 범위는 1025px 이상이다.
- 표지의 SOFT, SOLID, DESIGNER는 기존 레이어의 위치와 질감을 기준으로 최초 로딩에 순차 회전한다.
- 스냅 순서는 Hero → About → MOUNTUP → TOUS LES JOURS → BRINGGREEN → Footer다. `.projects`의 각 프로젝트가 독립적인 스냅 지점이다.
