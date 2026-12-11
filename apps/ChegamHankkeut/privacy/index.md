---
# 체감한끗 앱 개인정보 처리방침 (스토어 등록용 공개 URL: https://tootoomaa.github.io/apps/ChegamHankkeut/privacy/)
# 원본: ChegamHankkeut 저장소의 docs/privacy-policy.md. 내용을 고칠 때는 원본을 먼저 고치고 이 파일 본문에 그대로 복사한다.
layout: app-doc
title: "체감한끗(Feels Notch) 개인정보 처리방침 (Privacy Policy)"
lng_pair: id_apps_chegamhankkeut_privacy
meta_description: "체감한끗 앱의 개인정보 처리방침입니다. Feels Notch privacy policy."
on_site_search_exclude: true
---

# 체감한끗(Feels Notch) 개인정보 처리방침 (Privacy Policy)

- 시행일: 2026년 12월 10일 (이전 버전: 2026년 12월 9일)
- 적용 앱: 체감한끗(Feels Notch) (iOS App Store / Google Play, Apple Watch 포함)
- 운영자: Kwangsoo Kim (개인 개발자)
- 문의: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)
- 한국어 → English 순서로 같은 내용을 실었습니다. (English version follows the Korean text.)

---

# 한국어

## 1. 앱이 저장하는 정보
체감한끗은 회원가입이 없습니다. 출근·퇴근 시각, 추위·더위 성향, 알림 설정, 고른 도시 또는 대략적인 위치, 받아 온 시간별 날씨, 입은 옷과 "추웠어요·딱 좋았어요·더웠어요" 기록은 사용자의 기기 안에만 저장되고 운영자의 서버로 전송되지 않습니다.

## 2. 위치
출퇴근 시간대 날씨를 가져오기 위해 위치를 사용합니다. 위치 권한은 선택이며, 허용하면 앱을 쓰는 동안 대략적인 위치를 한 번 확인하고 소수 둘째 자리(약 1km)로 줄여서 씁니다. 허용하지 않거나 위치를 확인하지 못하면 도시를 직접 검색해 고를 수 있고, 권한은 기기 설정에서 언제든 끌 수 있습니다.

도시 검색(iOS)은 Apple 지도(MapKit)를 사용합니다. 입력한 검색어가 검색 결과를 받기 위해 Apple로 전송되며, 기기 식별자나 앱 기록은 붙이지 않습니다. 이 처리는 Apple의 개인정보 처리방침을 따릅니다. 고른 도시의 이름과 좌표(소수 둘째 자리로 줄임)는 기기 안에만 저장됩니다.

## 3. 날씨 받기 (Apple WeatherKit)
날씨는 Apple WeatherKit으로 받습니다. 이때 줄인 좌표와 조회 기간이 Apple로 전송되며, 기기 식별자나 기록은 붙이지 않습니다. 이 처리는 Apple의 개인정보 처리방침(<https://www.apple.com/legal/privacy/>)을 따릅니다. Android에서는 WeatherKit 호출용 인증 토큰을 운영자가 Google Firebase에 둔 토큰 서버에서 받습니다. 이 요청에는 위치나 기록이 담기지 않으며, 인터넷 요청의 특성상 Google이 접속 IP 주소 등 접속 기록을 남길 수 있습니다. 운영자는 이 접속 기록을 활용하지 않습니다.

## 4. Apple Watch
워치 앱은 iPhone 앱이 만든 표시용 요약(체감온도·추천 옷)과, 사용자가 워치에서 누른 피드백만 iPhone과 주고받습니다. 이 통신은 기기 사이에서만 이뤄집니다.

## 5. 알림
아침 날씨 알림과 저녁 옷차림 피드백 알림은 기기 안에서 예약되며, 알림 권한은 기기 설정에서 언제든 끌 수 있습니다.

## 6. 광고 (Google AdMob)
앱은 홈 화면 아래쪽, 기록 화면 아래쪽, 설정 화면 중간에 Google AdMob 배너 광고를 보여 줍니다. 홈 화면 위젯과 Apple Watch에는 광고가 없습니다.

Google AdMob은 광고 제공과 측정을 위해 다음 정보를 수집할 수 있습니다: 기기 식별자(광고 식별자 포함), 광고 상호작용 정보, IP 주소 기반 대략적 위치, 진단 정보. 앱이 저장한 출퇴근 시각, 위치, 날씨, 옷차림·피드백 기록은 광고에 쓰거나 Google에 보내지 않습니다.

- iOS에서는 앱을 처음 실행할 때 광고 추적에 관한 설명과 Apple의 추적 허용(ATT) 팝업을 한 번 보여 줍니다. 허용한 경우에만 광고 식별자가 맞춤 광고에 사용되며, 허용하지 않아도 맞춤이 아닌 광고가 표시되고 앱은 그대로 쓸 수 있습니다. 선택은 기기의 설정 > 개인정보 보호 및 보안 > 추적에서 바꿀 수 있습니다.
- 유럽 등 동의가 필요한 지역에서는 Google의 동의 화면이 표시되고, 해당 지역에서는 앱의 설정 > "광고 개인정보 설정"에서 언제든 선택을 바꿀 수 있습니다.
- Google의 정보 처리 방식: <https://policies.google.com/technologies/partner-sites>

## 7. 앱 사용 통계와 오류 보고 (Google Firebase)
앱을 고치고 개선하기 위해 Google Firebase Analytics(사용 통계)와 Firebase Crashlytics(오류 보고)를 사용합니다.

- Firebase Analytics는 앱 설치별 식별자, 앱에서 일어난 일부 이벤트(예: 처음 설정 완료, 피드백 입력, 알림 켜기, 위치 방식 선택), 기기 모델·운영체제·앱 버전, IP 주소로 추정한 국가 등 대략적 지역을 수집합니다.
- Firebase Crashlytics는 앱이 멈추거나 오류가 났을 때 오류 내용, 기기 모델·운영체제·앱 버전, 설치별 식별자를 수집합니다.
- 이 정보에는 위치 좌표, 도시 이름, 출퇴근 시각, 옷차림·피드백 기록 내용 같은 입력값을 넣지 않습니다. 광고 식별자(IDFA)는 사용하지 않으며, 이 정보를 광고에 쓰지 않습니다.
- 앱의 설정 > '사용 통계 및 진단 데이터 공유'에서 언제든 끌 수 있습니다.
- 유럽 등 동의가 필요한 지역에서는 동의한 경우에만 수집합니다.
- 정보는 Google의 서버(미국 등 해외 포함)에서 처리·보관되며, 보관과 삭제는 Google의 정책을 따릅니다. 운영자는 통계 화면과 오류 보고만 볼 수 있고, 특정 개인을 알아보는 데 쓰지 않습니다.
- Google의 정보 처리 방식: <https://firebase.google.com/support/privacy>

## 8. 운영자가 수집하지 않는 정보
운영자는 개인정보를 직접 수집하거나 서버에 보관하지 않습니다. 회원가입, 외부 로그인, 결제 기능이 없습니다. 앱에 포함된 Google AdMob이 광고를 위해 수집하는 정보는 6절, Google Firebase가 사용 통계와 오류 보고를 위해 수집하는 정보는 7절을 따르며, 그 밖에 운영자가 개인정보를 제3자에게 제공하거나 처리를 위탁하는 일은 없습니다.

## 9. 보관과 삭제
운영자는 사용자의 기록을 따로 보관하지 않습니다. Google AdMob과 Google Firebase가 수집한 정보의 보관과 삭제는 Google의 정책을 따릅니다. 기기에 저장된 기록은 앱의 설정 > 모든 기록 지우기 또는 앱 삭제로 모두 지워집니다. iOS에서는 사용자가 켠 iCloud·기기 백업에 앱 기록이 함께 담길 수 있으며, 이는 사용자의 Apple 계정 설정을 따르고 운영자는 접근할 수 없습니다.

## 10. 이용자의 권리
운영자가 보관하는 개인정보가 없으므로 열람·정정·삭제를 요청할 대상 정보가 없습니다. 모든 기록은 앱에서 직접 지울 수 있습니다. 궁금한 점은 아래 문의처로 연락해 주세요.

## 11. 아동
이 앱은 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 정보를 수집하지 않습니다.

## 12. 개인정보 보호책임자와 문의
- 개인정보 보호책임자: Kwangsoo Kim
- 이메일: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

개인정보 침해에 관한 신고나 상담은 아래 기관에 할 수 있습니다.
- 개인정보침해신고센터(한국인터넷진흥원): 국번 없이 118, privacy.kisa.or.kr
- 개인정보분쟁조정위원회: 1833-6972, www.kopico.go.kr

## 13. 변경
이 방침이 바뀌면 이 페이지에 게시하고 시행일을 갱신합니다.

---

# English

- Effective date: December 10, 2026 (previous version: December 9, 2026)
- Applies to: Feels Notch (iOS App Store / Google Play, including Apple Watch)
- Operator: Kwangsoo Kim (individual developer)

## 1. Data stored by the app
Feels Notch has no accounts. Your commute and return times, cold/heat sensitivity, notification settings, chosen city or approximate location, downloaded hourly weather, and your outfit and "cold / just right / hot" records are stored only on your device and are never sent to our servers.

## 2. Location
The app uses your location to get the weather for your commute. Location access is optional. If you allow it, the app checks your approximate location once while in use and rounds it to two decimal places (about 1 km). If you don't allow it or your location can't be determined, you can search for and pick a city instead, and you can turn off location access anytime in your device settings.

City search on iOS uses Apple Maps (MapKit). The text you type is sent to Apple to get search results, with no device identifier or app records attached, under the Apple Privacy Policy. The chosen city's name and coordinates (rounded to two decimal places) are stored only on your device.

## 3. Weather (Apple WeatherKit)
Weather comes from Apple WeatherKit. The rounded coordinates and the requested time range are sent to Apple, with no device identifier or records attached, under the Apple Privacy Policy (<https://www.apple.com/legal/privacy/>). On Android, the app gets a WeatherKit access token from our token server on Google Firebase. That request carries no location or records; as with any web request, Google may log access information such as your IP address. We do not use those logs.

## 4. Apple Watch
The watch app exchanges with your iPhone only a display summary (feels-like temperatures and outfit) and the feedback you tap on the watch. This happens only between your devices.

## 5. Notifications
Morning weather and evening outfit-feedback notifications are scheduled on your device. You can turn them off anytime in your device settings.

## 6. Ads (Google AdMob)
The app shows Google AdMob banner ads at the bottom of the home and history screens and in the middle of the settings screen. There are no ads in home screen widgets or on Apple Watch.

Google AdMob may collect device identifiers (including the advertising identifier), ad interaction data, approximate location based on IP address, and diagnostics for advertising and measurement. Your commute times, location, weather, and outfit/feedback records stored by the app are not used for ads or sent to Google.

- On iOS, when you first open the app, an explanation about ad tracking and Apple's App Tracking Transparency prompt are shown once. The advertising identifier is used for personalized ads only if you allow it; if you don't, you still see non-personalized ads and can use the app as usual. You can change this anytime in Settings > Privacy & Security > Tracking.
- In regions that require consent, Google's consent form is shown, and in those regions you can change your choice anytime from Settings > "Ad privacy settings" in the app.
- How Google uses data: <https://policies.google.com/technologies/partner-sites>

## 7. Usage statistics and crash reports (Google Firebase)
To fix and improve the app, we use Google Firebase Analytics (usage statistics) and Firebase Crashlytics (crash reports).

- Firebase Analytics collects a per-installation identifier, some in-app events (for example, finishing setup, submitting feedback, turning on notifications, choosing a location method), device model, OS and app version, and approximate region such as country estimated from your IP address.
- Firebase Crashlytics collects crash and error details, device model, OS and app version, and a per-installation identifier when the app crashes or hits an error.
- None of this includes your inputs such as location coordinates, city names, commute times, or outfit/feedback records. The advertising identifier (IDFA) is not used, and this data is not used for ads.
- You can turn this off at any time in the app under Settings > 'Share usage & diagnostics'.
- In regions where consent is required, such as Europe, we collect this data only if you agree.
- The data is processed and stored on Google's servers (including outside your country, such as in the United States) and is retained and deleted under Google's policies. We see only aggregate statistics and crash reports and do not use them to identify you.
- How Google handles this data: <https://firebase.google.com/support/privacy>

## 8. Data we do not collect
We do not collect personal information ourselves or keep it on any server. The app has no accounts, third-party sign-in, or payments. Information that Google AdMob, included in the app, collects for advertising is covered in section 6, and information Google Firebase collects for usage statistics and crash reports is covered in section 7; otherwise we do not share personal information with third parties or outsource its processing.

## 9. Retention and deletion
We do not keep your records. Data collected by Google AdMob and Google Firebase is retained and deleted under Google's policies. Records on your device are removed with Settings > Clear all data in the app, or by deleting the app. On iOS, app data may be included in iCloud or device backups you turn on; this follows your Apple account settings and we cannot access it.

## 10. Your rights
Because we hold no personal information, there is nothing to access, correct, or delete on our side. You can remove all records in the app. Contact us with any questions.

## 11. Children
The app is not directed to children under 14 and does not collect children's information.

## 12. Privacy officer and contact
- Privacy officer: Kwangsoo Kim
- Email: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 13. Changes
If this policy changes, we will post the update on this page and revise the effective date.
