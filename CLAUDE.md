# tootoomaa.github.io 작업 지침

Jekyll(Mr. Green Jekyll Theme) 기반 개인 사이트. `main` 에 푸시하면 GitHub Pages(`https://tootoomaa.github.io/`)로 배포된다.

## 앱 개인정보 처리방침 (`apps/`)

- **`apps/` 아래의 모든 페이지는 블로그 틀 없이 문서만 화면 전체에 보이게 한다.** 왼쪽 프로필·상단 메뉴·검색·푸터 등 블로그 테마 요소가 보이면 안 된다. 전용 레이아웃 `_layouts/app-doc.html` 을 쓰고, `_config.yml` 의 `defaults`(scope path `apps`)가 `layout: app-doc` 을 기본으로 넣는다. 페이지 머리말에 테마 레이아웃(`default`, `privacy-policy` 등)을 지정하지 않는다. 새 문서 종류를 추가할 때도 같은 레이아웃을 쓴다.
- 앱별 개인정보 처리방침은 `apps/<앱이름>/privacy/index.md` 에 둔다. 공개 URL 은 `https://tootoomaa.github.io/apps/<앱이름>/privacy/` 이고, 이 URL 을 App Store·Google Play 에 입력한다.
  - 예: MyPetCare → `apps/MyPetCare/privacy/index.md` → `https://tootoomaa.github.io/apps/MyPetCare/privacy/`
- `<앱이름>` 은 스토어 등록 앱 이름(영문)과 같게, 대소문자까지 그대로 쓴다. GitHub Pages URL 은 대소문자를 구분하므로 한 번 스토어에 등록한 경로는 바꾸거나 옮기지 않는다(링크가 깨지면 심사 반려 사유).
- 앱에 관한 다른 공개 문서가 필요하면 같은 앱 폴더 아래에 둔다(예: `apps/<앱이름>/terms/`, `apps/<앱이름>/support/`).
- 페이지 머리말(front matter)
  - `layout: app-doc` (블로그 테마 없이 문서만 화면 전체에 보이는 전용 레이아웃 `_layouts/app-doc.html`. 사이드 프로필·메뉴가 보이면 안 된다)
  - `title`: "<앱이름> 개인정보 처리방침 (Privacy Policy)"
  - `lng_pair`: `id_apps_<앱이름 소문자>_privacy` 처럼 사이트 안에서 겹치지 않게
  - `on_site_search_exclude: true`
- 본문의 원본은 각 앱 저장소에 둔다(MyPetCare 는 `docs/privacy-policy.md`). 여기 파일은 원본을 그대로 복사한 사본이므로, 내용을 고칠 때는 앱 저장소 원본을 먼저 고치고 본문을 통째로 다시 복사한다. 여기서만 고치지 않는다.
- 스토어 요건: HTML 페이지(PDF 불가), 로그인·지역 제한 없이 공개, 제목에 "개인정보 처리방침/Privacy Policy" 표기, 스토어에 표시되는 개발자명과 문의 연락처, 수집 항목·제3자·보관 및 삭제 방법 포함.
- 루트 `privacy-policy.md` 는 이 사이트(블로그) 자체의 방침이다. 앱 방침과 섞지 않는다.
