# 이미지 / 에셋 확보 목록 (퍼블리싱 전 체크)

| 용도 | 로컬 파일 | Figma 출처 |
|---|---|---|
| 아보카도 | `images/hero-avocado.png` | `100:642` |
| 프로필 자리표시자 | `images/profile.svg` | `69:130` |
| 마운트업 썸네일 | `images/project-mountup.jpg` | `69:250` |
| 뚜레쥬르 썸네일 | `images/project-tous-les-jours.jpg` | `69:266` |
| 브링그린 썸네일 | `images/project-bringgreen.jpg` | `69:280` |
| 제목 밝은·어두운 질감 | `images/heading-light.png`, `images/heading-dark.png` | `100:639`, `100:640`, `102:28`, `102:29` |
| 제목 질감 방향 적용본 | `images/heading-light-fill.png`, `images/heading-dark-fill.png` | 원본 질감에 Figma 회전 적용 |
| 글꼴 | `fonts/pretendard-variable.woff2`, `fonts/darumadrop-one.ttf` | Pretendard Variable 및 Darumadrop One |

## 규칙

1. 실제 사용 전 Figma 에셋 내보내기 여부와 **파일 실존, 투명도, 해상도** 확인.
2. 프로필 및 프로젝트 원본은 AI 이미지로 대체하거나 변형 금지.
3. 목적과 포맷으로 이름 결정. 대문자/공백/한글 경로를 새로 만들지 않는다.
4. 동일 이미지 변형 시 `-default`, `-hover`, `-mobile` 등 명확한 용도 접미사.
5. 이미지 lazy-loading 여부는 LCP 및 실제 위치에 따라 결정. 첫 화면의 아보카도는 지연 로딩을 피한다.
6. 존재하지 않는 이미지 경로를 가정해 `src`를 채우지 말고 미확보로 보고.
