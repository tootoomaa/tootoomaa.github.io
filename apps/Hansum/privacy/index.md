---
# 한숨(Hansum) 앱 개인정보 처리방침 (스토어 등록용 공개 URL: https://tootoomaa.github.io/apps/Hansum/privacy/)
# 앱 설정 화면 링크: app-rn/src/services/privacyPolicy.ts 의 PRIVACY_POLICY_URL 과 같은 주소.
# 원본: Hansum 저장소의 docs/privacy-policy.md. 내용을 고칠 때는 원본을 먼저 고치고 이 파일 본문에 그대로 복사한다.
# 규제/법무 검토 필요 (게시 전 확인, 이 주석은 페이지에 표시되지 않음):
#  - 통계 수집 기본값 켜짐 + 첫 실행 동의 화면 없음: 개인정보보호법(동의·고지), EU·영국 GDPR(사전 동의) 요건 충족 여부
#  - 버거움 단계(1~5)를 Firebase 이벤트로 보내는 것이 민감정보(건강) 해석 대상인지
#  - "익명" 표현: Firebase 는 설치별 식별자를 쓰므로 가명정보에 가까움. 앱 설정 문구("익명 사용 통계 보내기")와 함께 검토
#  - 6절 국외 이전 고지 항목(개인정보보호법 제28조의8) 충분성, 보관 기간 표기
#  - 아동(만 14세 미만) 문구, 스토어 개인정보 라벨(App Privacy / Data safety)과 일치 여부
layout: app-doc
title: "한숨(Hansum) 개인정보 처리방침 (Privacy Policy)"
lng_pair: id_apps_hansum_privacy
meta_description: "한숨(Hansum: Breathe & Play) 앱의 개인정보 처리방침입니다. Hansum privacy policy."
on_site_search_exclude: true
---

# 한숨(Hansum) 개인정보 처리방침 (Privacy Policy)

- 시행일: 2026년 12월 13일
- 적용 앱: 한숨(Hansum: Breathe & Play) (iOS App Store / Google Play)
- 운영자: Kwangsoo Kim (개인 개발자)
- 문의: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)
- 한국어 → English 순서로 같은 내용을 실었습니다. ([English version](#english))

---

# 한국어

## 1. 앱이 기기에 저장하는 정보
한숨은 회원가입과 로그인이 없습니다. 다음 정보는 사용자의 기기 안에만 저장되고 운영자의 서버로 전송되지 않습니다. 운영자는 서버를 두지 않습니다.

- 쉬어 간 기록: 날짜, 시작 시각, 고른 장난감, 마친 세트 수 ("쉬어 간 날들" 화면에 표시). 고른 버거움 단계는 기록에 저장하지 않습니다.
- 설정: 언어, 효과음·진동, 박자, 마지막으로 고른 장난감, 안내를 본 적이 있는지, 사용 통계 보내기 여부

## 2. 마이크
내쉬는 숨에 장난감이 반응하도록 마이크를 사용합니다.

- 앱은 마이크로 들어오는 **소리의 크기 값만** 실시간으로 읽고, 그 값은 화면을 움직이는 데 쓴 뒤 바로 버립니다.
- 소리를 **녹음하지 않고**, 파일로 만들거나 기기에 저장하지 않으며, 운영자나 제3자에게 보내지 않습니다.
- 마이크는 장난감 화면(호흡 중)과 처음 안내의 마이크 확인 단계에서만 켜집니다.
- 마이크 권한은 기기 설정에서 언제든 끌 수 있습니다. 장난감이 숨에 반응하는 앱이라, 권한을 끄면 쉼을 시작할 수 없습니다.

## 3. 앱 사용 통계와 오류 보고 (Google Firebase)
앱을 고치고 개선하기 위해 Google Firebase Analytics(사용 통계)와 Firebase Crashlytics(오류 보고)를 사용합니다. 이름, 이메일, 전화번호처럼 사용자를 직접 알아볼 수 있는 정보는 보내지 않습니다.

- **Firebase Analytics**는 다음을 수집합니다.
  - 앱 설치마다 무작위로 만들어지는 식별자(앱 인스턴스 ID)
  - 앱 안에서 일어난 일: 화면 이동, 버튼 누름, 처음 안내 단계, 마이크 권한 허용 여부, 쉼의 시작·완료·[조금 더]·그만두기, 설정 변경
  - 위 이벤트에 붙는 정해진 값: 고른 버거움 단계(1~5), 장난감, 박자, 마친 세트 수, 시작 경로(앱 또는 홈 화면 빠른 실행), 앱 언어
  - 기기 모델, 운영체제와 앱 버전, IP 주소로 추정한 국가 등 대략적 지역
- **Firebase Crashlytics**는 앱이 멈추거나 오류가 났을 때 오류 내용, 기기 모델, 운영체제와 앱 버전, 설치별 식별자를 수집합니다.
- 마이크 소리, 쉬어 간 기록 내용은 보내지 않습니다. 광고 식별자(IDFA·광고 ID)는 수집하지 않으며, 이 정보를 광고에 쓰지 않습니다. 앱에는 광고가 없습니다.
- 앱의 **설정 > 익명 사용 통계 보내기**를 끄면 사용 통계와 오류 보고를 모두 보내지 않습니다. 처음 설치했을 때는 켜져 있습니다.
- 운영자는 Firebase가 보여 주는 통계 화면과 오류 보고만 볼 수 있으며, 이를 특정 개인을 알아보는 데 쓰지 않습니다.
- Google의 정보 처리 방식: <https://firebase.google.com/support/privacy>

## 4. 운영자가 수집하지 않는 정보
운영자는 개인정보를 직접 수집하거나 서버에 보관하지 않습니다. 회원가입, 외부 로그인, 결제, 광고, 위치, 연락처, 사진 접근 기능이 없습니다. 3절의 Google Firebase를 제외하면 개인정보를 제3자에게 제공하거나 처리를 위탁하지 않습니다.

## 5. 처리 위탁

| 받는 곳 | 하는 일 |
|---|---|
| Google LLC (Firebase Analytics, Firebase Crashlytics) | 앱 사용 통계 집계, 오류 보고 |

## 6. 개인정보의 국외 이전
3절의 정보는 앱을 쓰는 동안 인터넷으로 Google의 서버에 전송되어 처리·보관됩니다.

- 이전받는 자: Google LLC (연락처: <https://support.google.com/policies/contact/general_privacy_form>)
- 이전되는 국가: 미국 등 Google이 서버를 운영하는 국가
- 이전 항목: 3절에 적은 설치별 식별자, 앱 이벤트와 정해진 값, 기기·운영체제·앱 버전, 대략적 지역, 오류 정보
- 이전 시기와 방법: 앱을 사용할 때 암호화된 네트워크로 전송
- 목적: 앱 사용 통계 집계, 오류 확인과 수정
- 보관 기간: Google Analytics 이벤트 데이터 보관 기간 설정과 Google의 정책에 따름
- 거부 방법과 영향: 앱의 설정 > 익명 사용 통계 보내기를 끄면 전송되지 않으며, 꺼도 앱의 모든 기능을 그대로 쓸 수 있습니다.

## 7. 보관과 삭제
- 운영자는 사용자의 기록을 따로 보관하지 않습니다.
- 기기에 저장된 쉬어 간 기록은 앱의 **설정 > 기록 지우기**로 지울 수 있고, 앱을 삭제하면 설정과 함께 모두 지워집니다.
- iOS에서는 사용자가 켠 iCloud·기기 백업에 앱 데이터가 함께 담길 수 있으며, 이는 사용자의 Apple 계정 설정을 따르고 운영자는 접근할 수 없습니다. Android 기기 백업도 사용자의 Google 계정 설정을 따릅니다.
- Google Firebase가 수집한 정보의 보관과 삭제는 Google의 정책을 따릅니다.

## 8. 이용자의 권리
운영자가 보관하는 개인정보가 없으므로 열람·정정·삭제를 요청할 대상 정보가 없습니다. 기기의 기록은 앱에서 직접 지울 수 있고, 사용 통계 전송은 설정에서 끌 수 있습니다. 궁금한 점은 아래 문의처로 연락해 주세요.

## 9. 아동
이 앱은 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 정보를 따로 수집하지 않습니다.

## 10. 건강 관련 안내
한숨은 숨으로 장난감을 움직이며 잠깐 쉬어 가는 앱이며, 의료기기가 아니고 진단·치료 목적이 아닙니다. 어지럽거나 숨이 차면 언제든 멈추고 평소처럼 숨 쉬세요.

## 11. 개인정보 보호책임자와 문의
- 개인정보 보호책임자: Kwangsoo Kim
- 이메일: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

개인정보 침해에 관한 신고나 상담은 아래 기관에 할 수 있습니다.
- 개인정보침해신고센터(한국인터넷진흥원): 국번 없이 118, privacy.kisa.or.kr
- 개인정보분쟁조정위원회: 1833-6972, www.kopico.go.kr

## 12. 변경
이 방침이 바뀌면 이 페이지에 게시하고 시행일을 갱신합니다.

---

# English

- Effective date: December 13, 2026
- Applies to: Hansum: Breathe & Play (iOS App Store / Google Play)
- Operator: Kwangsoo Kim (individual developer)
- Contact: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 1. Data stored on your device
Hansum has no accounts or sign-in. The following is stored only on your device and is never sent to our servers. We do not run any servers.

- Rest history: date, start time, chosen toy, and number of sets completed (shown on the "Days you rested" screen). The heaviness level you pick is not saved in the history.
- Settings: language, sound and haptics, breathing tempo, last toy used, whether you have seen the intro, and whether usage statistics are sent.

## 2. Microphone
The app uses the microphone so the toy can react to your exhale.

- The app reads **only the loudness level** of incoming sound in real time, uses it to move the toy on screen, and discards it right away.
- Sound is **never recorded**, saved as a file, stored on your device, or sent to us or anyone else.
- The microphone is on only on the toy screen (while breathing) and in the microphone check during the intro.
- You can turn off microphone access anytime in your device settings. Because the toys react to your breath, a session cannot start without it.

## 3. Usage statistics and crash reports (Google Firebase)
To fix and improve the app, we use Google Firebase Analytics (usage statistics) and Firebase Crashlytics (crash reports). We never send information that directly identifies you, such as your name, email, or phone number.

- **Firebase Analytics** collects:
  - a random identifier created for each installation (app instance ID)
  - in-app events: screen views, button taps, intro steps, whether microphone access was allowed, starting, finishing, "a little more" and stopping a session, and settings changes
  - fixed values attached to those events: chosen heaviness level (1–5), toy, tempo, sets completed, how the session was started (in the app or from a Home Screen quick action), and app language
  - device model, OS and app version, and approximate region such as country estimated from your IP address
- **Firebase Crashlytics** collects crash and error details, device model, OS and app version, and a per-installation identifier when the app crashes or hits an error.
- No microphone sound and no rest history content is sent. The advertising identifier (IDFA / advertising ID) is not collected, and this data is not used for ads. The app has no ads.
- Turning off **Settings > Send anonymous usage stats** in the app stops both usage statistics and crash reports. It is on when you first install the app.
- We see only aggregate statistics and crash reports in Firebase and do not use them to identify you.
- How Google handles this data: <https://firebase.google.com/support/privacy>

## 4. Data we do not collect
We do not collect personal information ourselves or keep it on any server. The app has no accounts, third-party sign-in, payments, ads, or access to your location, contacts, or photos. Apart from Google Firebase in section 3, we do not share personal information with third parties or outsource its processing.

## 5. Service providers

| Provider | Purpose |
|---|---|
| Google LLC (Firebase Analytics, Firebase Crashlytics) | Usage statistics and crash reports |

## 6. International transfer
The data in section 3 is sent over the internet while you use the app and is processed and stored on Google's servers.

- Recipient: Google LLC (contact: <https://support.google.com/policies/contact/general_privacy_form>)
- Countries: the United States and other countries where Google operates servers
- Data: the installation identifier, app events and fixed values, device/OS/app version, approximate region, and crash information listed in section 3
- When and how: sent over an encrypted connection while you use the app
- Purpose: usage statistics, finding and fixing errors
- Retention: according to the Google Analytics data retention setting and Google's policies
- How to opt out: turn off Settings > Send anonymous usage stats in the app. All features keep working when it is off.

## 7. Retention and deletion
- We do not keep your records.
- Rest history on your device can be removed with **Settings > Clear history** in the app, and everything, including settings, is removed when you delete the app.
- On iOS, app data may be included in iCloud or device backups you turn on; this follows your Apple account settings and we cannot access it. Android device backups follow your Google account settings.
- Data collected by Google Firebase is retained and deleted under Google's policies.

## 8. Your rights
Because we hold no personal information, there is nothing to access, correct, or delete on our side. You can clear your history in the app and turn off usage statistics in Settings. Contact us with any questions.

## 9. Children
The app is not directed to children under 14 and does not knowingly collect children's information.

## 10. Health notice
Hansum is an app for taking a short break by moving toys with your breath. It is not a medical device and is not intended to diagnose or treat any condition. If you feel dizzy or short of breath, stop anytime and breathe normally.

## 11. Privacy officer and contact
- Privacy officer: Kwangsoo Kim
- Email: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 12. Changes
If this policy changes, we will post the update on this page and revise the effective date.
