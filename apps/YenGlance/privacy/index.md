---
# YenGlance 앱 개인정보 처리방침 (스토어 등록용 공개 URL: https://tootoomaa.github.io/apps/YenGlance/privacy/)
# 원본: YenGlance 저장소의 docs/privacy-policy.md. 내용을 고칠 때는 원본을 먼저 고치고 이 파일 본문에 그대로 복사한다.
layout: app-doc
title: "한눈엔(YenGlance) 개인정보 처리방침 (Privacy Policy)"
lng_pair: id_apps_yenglance_privacy
meta_description: "한눈엔 앱의 개인정보 처리방침입니다. YenGlance privacy policy."
on_site_search_exclude: true
---

# 한눈엔(YenGlance) 개인정보 처리방침 (Privacy Policy)

- 시행일 2026년 12월 16일 (이전 방침 2026년 12월 10일). 4절의 선택 기능은 1.0.1부터 제공됩니다.
- 적용 앱: 한눈엔(YenGlance) (iOS App Store / Google Play)
- 운영자: Kwangsoo Kim (개인 개발자)
- 문의: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)
- 한국어 → English 순서로 같은 내용을 실었습니다. (English version follows the Korean text.)

---

# 한국어

## 1. 앱이 저장하는 정보

한눈엔은 회원가입이 없습니다. 계산 기록과 마지막으로 받은 환율은 기기 안에만 보관합니다. 내 통화, 앱 언어, 사용 통계 전송 여부와 화면 설정도 기기에 저장합니다. 선택한 사용 통계에 포함되는 항목은 4절에서 설명합니다.

처음 실행할 때 내 통화를 정하기 위해 기기의 지역 설정(예: 대한민국)을 기기 안에서 읽습니다. 위치 정보(GPS)는 쓰지 않으며, 통화 선택에 사용한 지역 설정 값을 직접 전송하지 않습니다. 내 통화는 설정에서 언제든 바꿀 수 있습니다.

## 2. 환율 받기

앱은 엔화 환율을 보여 주기 위해 운영자가 GitHub Pages(tootoomaa.github.io)에 올려 둔 환율 파일을 내려받습니다. 이 요청에는 기기 식별자나 사용자 정보를 붙이지 않습니다. 다만 인터넷 요청의 특성상 GitHub이 접속 IP 주소 등 접속 기록을 남길 수 있으며, 이는 GitHub의 개인정보 처리방침(<https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement>)을 따릅니다. 운영자는 이 접속 기록을 받거나 활용하지 않습니다.

## 3. 카메라

가격표와 메뉴판의 엔화 가격을 읽어 내 통화로 보여 주기 위해, 카메라 화면을 쓰는 동안에만 카메라를 사용합니다. 글자 인식은 기기 안에서만 처리하며, 사진이나 영상을 저장하거나 외부로 전송하지 않습니다. 카메라 권한은 기기 설정에서 언제든 끌 수 있고, 꺼도 키패드 환산은 그대로 쓸 수 있습니다.

Android에서는 Google ML Kit로 글자를 인식합니다. ML Kit는 진단과 사용 분석을 위해 설치별 식별자, 기기와 앱 정보, 인식 기능의 실행 내역, 처리 시간, 이미지 형식과 해상도, 입출력 크기와 오류 코드를 암호화해 Google에 전송할 수 있습니다. 이 동작은 4절의 Firebase 설정과 별개이며 앱에 따로 끄는 설정은 없습니다. 사진과 인식한 글자 내용은 전송하지 않습니다. [ML Kit 데이터 안내](https://developers.google.com/ml-kit/android-data-disclosure)

## 4. 선택 사항인 사용 통계와 오류 보고

첫 안내 또는 설정에서 사용 통계와 오류 보고 전송을 켜면 기능 개선과 오류 해결을 위해 Google Firebase를 사용합니다. 기본값은 꺼짐이며, 끈 상태에서도 모든 기능을 이용할 수 있습니다.

- Google Analytics는 앱 사용 시간, 방문한 화면, 누른 버튼과 선택한 테마, 가격 인식 성공률 구간과 시도 횟수 구간을 처리합니다. 앱 인스턴스 식별자, 기기·운영체제 정보, 언어와 대략적인 지역 정보가 포함될 수 있습니다.
- Crashlytics는 설치 식별자, 앱과 기기 정보, 충돌 당시 실행 경로와 오류 내역, 직전 화면과 동작 정보를 처리합니다.
- 계산 금액과 기록, 촬영 영상, 카메라가 읽은 문자, 검색어, 문의 메일 본문을 분석 이벤트나 진단용 보조 로그에 넣지 않습니다. 광고에 사용하지 않습니다.

Google이 이 정보를 해외 서버에서 처리할 수 있습니다. 처리 항목과 보관 기준은 [Firebase 개인정보 안내](https://firebase.google.com/support/privacy)에서 확인할 수 있습니다.

## 5. 보관과 삭제

설정에서 언제든 Firebase 전송을 끌 수 있습니다. 이미 보낸 정보는 앱을 삭제해도 즉시 지워지지 않으며 서비스별 보관 설정에 따라 처리됩니다. 기기에 저장된 기록은 앱을 삭제하면 모두 지워집니다. iOS에서는 사용자가 켠 iCloud·기기 백업에 앱 기록이 함께 담길 수 있으며, 이는 사용자의 Apple 계정 설정을 따르고 운영자는 접근할 수 없습니다.

## 6. 이용자의 권리

기기 안의 계산 기록은 기록 화면에서 지울 수 있습니다. 정보 열람·정정·삭제 요청이나 문의는 아래 연락처로 보내 주세요.

## 7. 아동

이 앱은 만 14세 미만 아동을 대상으로 하지 않습니다.

## 8. 개인정보 보호책임자와 문의

- 개인정보 보호책임자: Kwangsoo Kim
- 이메일: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

개인정보 침해에 관한 신고나 상담은 아래 기관에 할 수 있습니다.

- 개인정보침해신고센터(한국인터넷진흥원): 국번 없이 118, privacy.kisa.or.kr
- 개인정보분쟁조정위원회: 1833-6972, www.kopico.go.kr

## 9. 변경

이 방침이 바뀌면 이 페이지에 게시하고 시행일을 갱신합니다.

---

# English

- Effective December 16, 2026 (previous policy dated December 10, 2026). Optional reporting in section 4 is available from version 1.0.1.
- Applies to: YenGlance (iOS App Store / Google Play)
- Operator: Kwangsoo Kim (individual developer)

## 1. Data stored by the app

YenGlance has no accounts. Your calculations and the last downloaded rate stay on your device. Your device also stores currency, language, display and reporting preferences. Section 4 explains what optional reporting includes.

On first launch, the app reads your device's region setting on the device to pick your home currency. It does not use location (GPS), and the app does not send the region setting used for currency selection. You can change your home currency anytime in Settings.

## 2. Exchange rate download

To show the yen exchange rate, the app downloads a rate file that we host on GitHub Pages (tootoomaa.github.io). The request carries no device identifier or personal information. As with any web request, GitHub may log access information such as your IP address under the GitHub General Privacy Statement (<https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement>). We do not receive or use those logs.

## 3. Camera

To read yen prices on price tags and menus and show them in your home currency, the app uses the camera only while the camera screen is open. Text recognition runs on the device only; photos and video are never stored or sent anywhere. You can turn off camera access anytime in your device settings, and the keypad calculator still works.

On Android, Google ML Kit recognizes text. For diagnostics and usage analytics, ML Kit may send Google an installation identifier, device and app details, recognition events, latency, image format and resolution, input and output sizes and error codes over an encrypted connection. This is separate from the Firebase setting in section 4 and has no in-app opt-out. Images and recognized text stay on your device. [ML Kit data disclosure](https://developers.google.com/ml-kit/android-data-disclosure)

## 4. Optional usage statistics and crash reports

If you turn on sharing during onboarding or in Settings, the app uses Google Firebase to improve features and investigate errors. Sharing is off by default. All features work with sharing off.

- Google Analytics processes app engagement, screens visited, button actions, theme selections, price detection rate ranges and attempt ranges. Data may include an app instance ID, device and OS details, language and approximate location.
- Crashlytics processes installation IDs, app and device details, stack traces, error details and recent screens and actions.
- We exclude amounts, calculation history, camera images, recognized text, search queries and support email contents from custom events and diagnostic breadcrumbs. We do not use the data for advertising.

Google may process these data on servers abroad. See [Firebase privacy information](https://firebase.google.com/support/privacy) for processing and retention details.

## 5. Retention and deletion

You can turn Firebase reporting off at any time in Settings. Uninstalling the app does not immediately erase previously submitted data, which follow service retention settings. Records on your device are removed when you delete the app. On iOS, app data may be included in iCloud or device backups you turn on; this follows your Apple account settings and we cannot access it.

## 6. Your rights

You can delete calculations in History. For access, correction or deletion requests, contact us below.

## 7. Children

The app is not directed to children under 14.

## 8. Privacy officer and contact

- Privacy officer: Kwangsoo Kim
- Email: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 9. Changes

If this policy changes, we will post the update on this page and revise the effective date.
