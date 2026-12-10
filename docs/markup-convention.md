# 김가은 포트폴리오 마크업 / 레이어 네이밍 컨벤션

> **기존 Figma에 적용된 이름을 우선**한다.

## 명명 규칙

| Figma 표기 | 해석 | 예시 |
|---|---|---|
| `header`, `footer` | 시맨틱 태그 | `<header>`, `<footer>` |
| `hero` | 구역과 클래스 | `<section class="hero">` |
| `project-mountup` | 공통 프로젝트와 개별 클래스 | `<article class="project project-mountup">` |

## HTML 기본 구조

```html
<main>
    <section class="hero" aria-labelledby="hero-heading">
        <h1 class="hero-heading" id="hero-heading">Soft &amp; Solid Designer</h1>
    </section>
    <section class="about" aria-label="프로필"></section>
    <section class="projects" aria-label="프로젝트"></section>
</main>
<footer class="footer"></footer>
```

- 위 마크업은 **명명법 예시**이며 실제 레이아웃/완성 소스가 아니다.
- 표지 제목은 `h1`, 섹션과 프로젝트 제목은 문서 계층에 맞게 배치한다.
- 버튼과 링크는 중첩하지 않는다. 반복 목록에는 `ul > li`를 사용한다.
- 프로필과 프로젝트는 PC에서 최대 1560px로 정렬한다. 바깥 여백은 디자인과 뷰포트 너비에 맞춰 조정한다.
- `main` 내 섹션의 **표시 순서는 Figma 캔버스에서 실제 보이는 위아래 순서**로 정한다. Figma 레이어 패널의 쌓임 순서가 본문 순서와 다를 수 있다.

## 버튼 / 상태 / 이벤트

- 상태를 바꾸는 조작: `<button type="button">`; 다른 페이지 이동: `<a>`.
- 상태는 `.skills.is-pending` 등 기본 클래스 + 상태 클래스 사용.
- 스크롤 등장과 스킬 바는 기본 브라우저 API를 사용하고 모션 감소 설정을 존중한다.
- 새 인터랙션은 PC 전용이다. 표지 타이포그래피와 문서 스냅은 `style.css`에서 관리한다. 스냅은 기존 시맨틱 구역과 프로젝트 `article`에 지정한다.
- JS 셀렉터는 별도 `data-*`를 써도 좋으나, 기존 Figma에서 매핑된 CSS 클래스명 변경을 피한다.

## 이미지 / 아이콘

- 프로젝트 썸네일은 원본 비율과 Figma 크롭을 유지하며 호버 시 CSS로 확대한다.
- 장식 배경과 반투명 딤은 CSS `background` 또는 `::before/::after` 가능. 텍스트가 이미지에만 들어가도록 하지 않는다.
- 아이콘은 SVG 또는 Figma 에셋. 외부 아이콘으로 무단 교체하지 않는다.
- 자산 경로는 절대경로 `/images/...`보다 `./images/...` 형태를 우선해 GitHub Pages 하위 경로를 지원한다.

## CSS 구분

- `reset.css`: 기본 요소 초기화.
- `style.css`: Figma 기반 디자인 토큰, PC 및 공통 레이아웃, 컴포넌트.
- `responsive.css`: 기존 반응형 스타일 유지.
- Figma 1920px 프레임은 **검수 기준이지 고정 CSS 너비가 아님**.

## 우선순위

1. 사용자의 최신 명시 지시
2. 최신 Figma 실제 속성·디자인
3. 이 프로젝트의 `AGENTS.md`
4. 이 컨벤션
5. 일반 웹 접근성·표준 모범 사례

모순이 확인되면 임의로 고치지 말고 변경/선택 근거를 기록한다.
