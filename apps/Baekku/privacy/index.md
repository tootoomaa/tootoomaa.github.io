---
# 배꾸(Baekku) 앱 개인정보 처리방침 (스토어 등록용 공개 URL: https://tootoomaa.github.io/apps/Baekku/privacy/)
# 앱 설정 화면 링크: Baekku 저장소 app-rn/src/config/app.ts 의 PRIVACY_URL 과 같은 주소.
# 원본: Baekku 저장소의 docs/privacy-policy.md. 내용을 고칠 때는 원본을 먼저 고치고 이 파일 본문에 그대로 복사한다.
# 규제/법무 검토 필요 (게시 전 확인, 이 주석은 페이지에 표시되지 않음):
#  - 통계·오류 보고는 기본 끔이고 설정에서 직접 켠 경우에만 보낸다(2026-12-23). 켜는 행위가 개인정보보호법·EU·영국 GDPR 의 동의 요건을 충족하는지
#  - Firebase 는 설치별 식별자를 쓰므로 "익명"이라는 표현은 쓰지 않았다. 앱 안 문구와 함께 검토
#  - 7절 국외 이전 고지 항목(개인정보보호법 제28조의8) 충분성, 보관 기간 표기
#  - 스토어 개인정보 라벨(App Privacy / Data safety)과 일치 여부
#  - 10절 아동: 만 14세 미만도 쓰는 앱(2026-12-23 결정). 법정대리인 동의(개인정보보호법 제22조의2), 미국 COPPA, Google Play 가족 정책과의 정합, 아동이 통계 설정을 직접 켠 경우의 처리는 규제 검토 필요
#  - 4절 광고(Google AdMob): Google Mobile Ads SDK 가 실제로 보내는 항목과 일치 여부, 유럽경제지역·영국 배포 시 동의 화면(Google EU 사용자 동의 정책) 필요 여부
layout: app-doc
title: "배꾸(Decoo) 개인정보 처리방침 (Privacy Policy)"
lng_pair: id_apps_baekku_privacy
meta_description: "배꾸(Decoo) 앱의 개인정보 처리방침입니다. Decoo privacy policy."
on_site_search_exclude: true
---

# 배꾸(Decoo) 개인정보 처리방침 (Privacy Policy)

- 시행일: 2026년 12월 23일
- 적용 앱: 배꾸(Decoo) (iOS App Store / Google Play)
- 운영자: Kwangsoo Kim (개인 개발자)
- 문의: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)
- 한국어 → English 순서로 같은 내용을 실었습니다. ([English version](#english))

---

# 한국어

## 1. 앱이 기기에 저장하는 정보
배꾸는 회원가입과 로그인이 없습니다. 다음 정보는 사용자의 기기 안에만 저장되고 운영자의 서버로 전송되지 않습니다. 운영자는 서버를 두지 않습니다.

- 꾸미는 중인 배경화면: 올린 사진의 사본, 글씨 내용, 스티커·형광펜·마스킹 테이프·배경과 각 요소의 위치·크기·순서 (앱을 다시 열었을 때 이어서 꾸미기 위해 저장)
- 내 배경화면 목록: 보관한 배경화면과 미리보기 이미지
- 설정: 화면 모드(라이트·다크), 처음 안내를 본 적이 있는지, 시계 미리보기 상태, 접는 폰에서 쓴 화면 크기(접은 화면·펼친 화면), 사용 통계 및 오류 보고 보내기 여부

## 2. 사진
- **사진 고르기**: 사용자가 기기의 사진 고르기 화면에서 직접 고른 사진만 앱이 읽습니다. 고르지 않은 사진에는 접근하지 않습니다. 고른 사진은 꾸미는 데 쓰려고 앱 안에 사본으로 보관하며, 기기 밖으로 보내지 않습니다.
- **사진 누끼(iOS 17 이상)**: 사용자가 고른 사진에서 피사체만 오려 스티커로 올립니다. 오리는 처리는 기기 안에서 이루어지며 사진을 기기 밖으로 보내지 않습니다.
- **저장**: 저장을 누르면 완성한 배경화면 이미지를 기기의 사진 앱(갤러리)에 저장합니다. 사진 저장 권한은 이때만 사용합니다.
- **배경화면 적용(Android)**: 저장한 뒤 사용자가 적용할 화면(잠금화면·홈 화면·두 화면)을 고르고 적용을 누른 경우에만, 배경화면 설정 권한으로 저장한 이미지를 배경화면으로 적용합니다. iOS에서는 앱이 배경화면을 바꾸지 않으며 설정 방법만 안내합니다.
- 사진, 사진을 오린 선, 글씨 내용은 운영자나 제3자에게 전송되지 않고, 3절의 사용 통계에도 넣지 않습니다.

## 3. 앱 사용 통계와 오류 보고 (Google Firebase)
앱을 고치고 개선하기 위해 Google Firebase Analytics(사용 통계)와 Firebase Crashlytics(오류 보고)를 사용합니다. 이 기능은 처음 설치했을 때 꺼져 있으며, 사용자가 앱의 **설정 > 사용 통계 및 오류 보고 보내기**를 직접 켠 경우에만 아래 정보를 보냅니다. 이름, 이메일, 전화번호처럼 사용자를 직접 알아볼 수 있는 정보는 보내지 않습니다.

- 켠 경우 **Firebase Analytics**는 다음을 수집합니다.
  - 앱 설치마다 무작위로 만들어지는 식별자(앱 인스턴스 ID)
  - 앱 안에서 일어난 일: 화면 이동, 처음 안내 단계, 보상형 광고 결과(끝까지 봄·중간에 닫음·광고 없음), 추가 메뉴 열기와 고른 요소 종류(사진·스티커·글씨·형광펜·마스킹 테이프·배경·시계), 시계 미리보기 켜기·끄기와 모양, 사진 추가, 배경 적용, 사진 배경의 위치·크기 조절, 요소 적용, 사진 정렬, 접는 폰에서 꾸밀 화면(접은 화면·펼친 화면) 고르기, 내 배경화면 목록에서 배경화면 열기·새로 만들기·삭제, 실행 취소·다시 실행, 저장 성공·실패, Android 배경화면 적용 결과
  - 위 이벤트에 붙는 정해진 값: 고른 사진의 장수, 저장할 때의 요소 개수, 배경 종류(단색·그라데이션·무늬·풍경·사진·포토부스), 사진 배경을 확대했는지, 적용한 요소의 종류(글씨·스티커·형광펜·마스킹 테이프·사진 누끼)와 새로 올린 것인지 고친 것인지, 보관 중인 배경화면의 개수, 적용한 화면(잠금화면·홈 화면·두 화면)과 결과
  - 기기 모델, 운영체제와 앱 버전, IP 주소로 추정한 국가 등 대략적 지역
- 켠 경우 **Firebase Crashlytics**는 앱이 멈추거나 오류가 났을 때 오류 정보(오류가 난 위치), 기기 모델, 운영체제와 앱 버전, 설치별 식별자를 수집합니다.
- 사진, 글씨 내용, 파일 경로는 보내지 않습니다. 광고 식별자(IDFA·광고 ID)는 수집하지 않으며, 사용 통계가 기기 식별자(Android의 Android ID, iOS의 공급업체 식별자 IDFV)를 수집하지 않도록 설정했습니다. 이 통계와 오류 정보를 광고에 쓰지 않고, 맞춤형 광고에 쓰이지 않도록 설정했습니다. 앱의 광고는 4절에 따로 적었습니다.
- 켠 뒤에도 앱의 **설정 > 사용 통계 및 오류 보고 보내기**를 끄면 사용 통계와 오류 보고를 모두 보내지 않습니다.
- 운영자는 Firebase가 보여 주는 통계 화면과 오류 보고만 볼 수 있으며, 이를 특정 개인을 알아보는 데 쓰지 않습니다.
- Google의 정보 처리 방식: <https://firebase.google.com/support/privacy>

## 4. 광고 (Google AdMob)
배꾸는 Google AdMob의 보상형 광고와 배너 광고를 사용합니다. 다른 종류의 광고(전면 광고 등)는 없습니다.

- **보상형 광고가 보이는 때**: 내 배경화면 목록에서 새로 만들기(+)를 눌러 배경화면을 하나 더 만들 때, 광고를 끝까지 보면 새 배경화면을 만들 수 있다고 먼저 알리고 사용자가 광고 보기를 고른 경우에만 광고를 보여 줍니다. 취소하면 광고는 나오지 않고 새 배경화면도 만들어지지 않습니다.
- **배너 광고가 보이는 곳**: 내 배경화면 목록 화면의 맨 아래에 배너 광고가 표시됩니다. 배경화면을 꾸미는 편집 화면과 그 밖의 화면에는 광고가 없습니다.
- **Google이 처리하는 정보**: 광고를 불러오고 보여 주고 부정 사용을 막기 위해 앱에 들어 있는 Google Mobile Ads SDK가 IP 주소(국가 등 대략적 지역 추정에 사용), 기기 모델·운영체제·앱 버전 같은 기기 정보, 앱 또는 개발자 단위의 식별자, 광고가 표시되었는지와 광고를 눌렀는지 같은 광고 이용 기록, 진단 정보를 Google로 보낼 수 있습니다. 이 전송은 내 배경화면 목록을 열어 광고를 불러올 때부터 일어날 수 있습니다.
- **만 14세 미만도 쓰는 앱에 맞춘 광고 설정**: 배꾸는 만 14세 미만 아동도 쓸 수 있고 사용자의 나이를 묻지 않습니다. 그래서 보상형 광고와 배너 광고 모두, 모든 사용자에게 아래와 같이 설정해 광고를 요청합니다.
  - 모든 광고 요청을 Google의 아동 대상 취급으로 표시합니다.
  - 광고 콘텐츠 등급을 전체 이용가(G)로 제한해 요청합니다.
  - 맞춤형이 아닌 광고만 요청합니다.
  - 광고 식별자를 쓰지 않습니다. iOS에서는 추적 허용을 요청하지 않으므로 광고 식별자(IDFA)를 쓰지 않고, Android에서는 광고 ID 권한을 앱에서 뺐습니다.
  - 아동 대상 취급과 등급 설정이 적용되지 않으면 광고를 요청하지 않습니다.
- 사진, 글씨 내용, 꾸민 배경화면은 광고에 쓰이지 않으며 Google에 보내지 않습니다.
- 광고 요청은 **설정 > 사용 통계 및 오류 보고 보내기**로 끌 수 없습니다. 보상형 광고는 광고 보기를 고르지 않으면 표시되지 않습니다.
- Google이 광고에서 정보를 쓰는 방식: <https://policies.google.com/technologies/partner-sites>, Google 개인정보처리방침: <https://policies.google.com/privacy>

## 5. 운영자가 수집하지 않는 정보
운영자는 개인정보를 직접 수집하거나 서버에 보관하지 않습니다. 회원가입, 외부 로그인, 결제, 위치, 연락처, 카메라, 마이크 기능이 없습니다. 3절의 Google Firebase와 4절의 Google AdMob을 제외하면 개인정보를 제3자에게 제공하거나 처리를 위탁하지 않습니다.

## 6. 처리 위탁

| 받는 곳 | 하는 일 |
|---|---|
| Google LLC (Firebase Analytics, Firebase Crashlytics) | 앱 사용 통계 집계, 오류 보고 |
| Google LLC (Google AdMob) | 광고(보상형·배너) 제공, 광고 부정 사용 방지 |

## 7. 개인정보의 국외 이전
3절과 4절의 정보는 앱을 쓰는 동안 인터넷으로 Google의 서버에 전송되어 처리·보관됩니다.

- 이전받는 자: Google LLC (연락처: <https://support.google.com/policies/contact/general_privacy_form>)
- 이전되는 국가: 미국 등 Google이 서버를 운영하는 국가
- 이전 항목: 3절에 적은 설치별 식별자, 앱 이벤트와 정해진 값, 기기·운영체제·앱 버전, 대략적 지역, 오류 정보와 4절에 적은 IP 주소, 기기 정보, 앱 또는 개발자 단위의 식별자, 광고 이용 기록, 진단 정보
- 이전 시기와 방법: 앱을 사용할 때 암호화된 네트워크로 전송 (3절의 정보는 설정에서 켠 경우에만)
- 목적: 앱 사용 통계 집계, 오류 확인과 수정, 광고(보상형·배너) 제공
- 보관 기간: Google Analytics 이벤트 데이터 보관 기간 설정과 Google의 정책에 따름
- 거부 방법과 영향: 3절의 정보는 앱의 설정 > 사용 통계 및 오류 보고 보내기를 켜지 않으면 전송되지 않고, 켠 뒤에도 끄면 전송되지 않습니다. 꺼 두어도 앱의 모든 기능을 그대로 쓸 수 있습니다. 4절의 광고 관련 전송은 이 설정으로 끌 수 없습니다.

## 8. 보관과 삭제
- 운영자는 사용자의 사진이나 작업을 따로 보관하지 않습니다.
- 기기에 저장된 작업과 사진 사본은 앱을 삭제하면 설정과 함께 모두 지워집니다. 사진 앱(갤러리)에 저장한 배경화면 이미지는 앱을 삭제해도 남으며, 사진 앱에서 직접 지울 수 있습니다.
- iOS에서는 사용자가 켠 iCloud·기기 백업에 앱 데이터가 함께 담길 수 있으며, 이는 사용자의 Apple 계정 설정을 따르고 운영자는 접근할 수 없습니다. Android 기기 백업도 사용자의 Google 계정 설정을 따릅니다.
- Google Firebase와 Google AdMob이 수집한 정보의 보관과 삭제는 Google의 정책을 따릅니다.

## 9. 이용자의 권리
운영자가 보관하는 개인정보가 없으므로 열람·정정·삭제를 요청할 대상 정보가 없습니다. 기기의 작업은 앱에서 직접 지울 수 있고, 사용 통계 전송은 처음부터 꺼져 있으며 설정에서 켜고 끌 수 있습니다. 궁금한 점은 아래 문의처로 연락해 주세요.

## 10. 아동
- 배꾸는 나이 제한 없이 쓸 수 있으며, 만 14세 미만 아동도 사용할 수 있습니다.
- 앱은 이름, 나이, 생년월일, 연락처를 묻지 않습니다. 그래서 운영자는 사용자가 아동인지 알 수 없고, 아동의 정보를 따로 구분해 수집하지 않습니다.
- 광고(4절)는 만 14세 미만도 쓰는 앱에 맞추어, 모든 사용자에게 Google의 아동 대상 취급과 전체 이용가(G) 광고 등급을 적용해 요청합니다. 맞춤형 광고는 요청하지 않고 광고 식별자도 쓰지 않습니다.
- 3절의 사용 통계와 오류 보고는 처음부터 꺼져 있어, 앱의 설정에서 직접 켜지 않으면 보내지 않습니다. 보호자는 아동이 쓰는 기기에서 이 설정이 꺼져 있는지 확인하고 끌 수 있으며, 궁금한 점은 아래 문의처로 연락해 주세요.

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

- Effective date: December 23, 2026
- Applies to: Decoo (iOS App Store / Google Play)
- Operator: Kwangsoo Kim (individual developer)
- Contact: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 1. Data stored on your device
Decoo has no accounts or sign-in. The following is stored only on your device and is never sent to our servers. We do not run any servers.

- The wallpaper you are working on: copies of the photos you added, the text you typed, stickers, highlighter strokes, washi tape, the background, and the position, size and order of each item (saved so you can continue when you reopen the app)
- My wallpapers: the wallpapers you keep and their preview images
- Settings: appearance (light or dark), whether you have seen the intro, the clock preview state, the screen sizes used on a foldable phone (folded and unfolded), and whether usage statistics and crash reports are sent

## 2. Photos
- **Picking photos**: The app reads only the photos you choose yourself in your device's photo picker. It does not access photos you did not choose. Chosen photos are kept as copies inside the app for decorating and are never sent off your device.
- **Cut out subject (iOS 17 or later)**: The app cuts the subject out of a photo you chose and adds it as a sticker. This is processed on your device and the photo is never sent off your device.
- **Saving**: When you tap save, the finished wallpaper image is saved to your device's Photos app (gallery). Permission to add to your photo library is used only for this.
- **Applying the wallpaper (Android)**: Only after you save, choose a screen (Lock screen, Home screen, or both) and tap apply does the app use the set-wallpaper permission to apply the saved image. On iOS the app never changes your wallpaper; it only shows you how to set it.
- Photos, cut-out lines, and the text you type are never sent to us or to third parties, and are not included in the usage statistics in section 3.

## 3. Usage statistics and crash reports (Google Firebase)
To fix and improve the app, we use Google Firebase Analytics (usage statistics) and Firebase Crashlytics (crash reports). This is off when you first install the app, and the data below is sent only if you turn on **Settings > Send usage statistics and crash reports** yourself. We never send information that directly identifies you, such as your name, email, or phone number.

- When turned on, **Firebase Analytics** collects:
  - a random identifier created for each installation (app instance ID)
  - in-app events: screen views, intro steps, the result of a rewarded ad (watched to the end, closed early, or no ad available), opening the add menu and which kind of item you picked (photo, sticker, text, highlighter, washi tape, background, clock), turning the clock preview on or off and its style, adding photos, applying a background, adjusting the position and size of a photo background, applying an item, photo arrangement, choosing which screen to decorate on a foldable phone (folded or unfolded), opening, creating or deleting a wallpaper in My wallpapers, undo and redo, save success or failure, and the result of applying a wallpaper on Android
  - fixed values attached to those events: the number of photos picked, the number of items when saving, the background kind (solid, gradient, pattern, landscape, photo, photo booth), whether a photo background was zoomed in, the kind of item applied (text, sticker, highlighter, washi tape, cut-out subject) and whether it was new or edited, the number of wallpapers you keep, and which screen was applied (Lock screen, Home screen, or both) with its result
  - device model, OS and app version, and approximate region such as country estimated from your IP address
- When turned on, **Firebase Crashlytics** collects error information (where the error occurred), device model, OS and app version, and a per-installation identifier when the app crashes or hits an error.
- No photos, typed text, or file paths are sent. The advertising identifier (IDFA / advertising ID) is not collected, and usage statistics are configured not to collect device identifiers (Android ID on Android, the identifier for vendors, IDFV, on iOS). These statistics and crash data are not used for ads and are configured not to be used for personalized advertising. Ads in the app are described in section 4.
- After turning it on, turning off **Settings > Send usage statistics and crash reports** in the app stops both usage statistics and crash reports.
- We see only aggregate statistics and crash reports in Firebase and do not use them to identify you.
- How Google handles this data: <https://firebase.google.com/support/privacy>

## 4. Ads (Google AdMob)
Decoo uses rewarded ads and banner ads from Google AdMob. There are no other kinds of ads (no interstitials).

- **When rewarded ads appear**: When you tap New (+) in My wallpapers to create one more wallpaper, the app first tells you that watching an ad to the end lets you create a new wallpaper, and shows the ad only if you choose to watch it. If you cancel, no ad is shown and no new wallpaper is created.
- **Where banner ads appear**: A banner ad is shown at the bottom of the My wallpapers screen. There are no ads on the editing screen or on any other screen.
- **Data Google processes**: To load and show ads and to prevent fraud, the Google Mobile Ads SDK in the app may send Google your IP address (used to estimate approximate region such as country), device information such as model, OS and app version, app-level or developer-level identifiers, ad activity such as whether an ad was shown or tapped, and diagnostic information. This can start when you open My wallpapers and ads are loaded.
- **Ad settings for an app that children under 14 also use**: Decoo can be used by children under 14 and does not ask for your age. For both rewarded and banner ads, the app therefore requests ads for every user with the settings below.
  - Every ad request is marked for Google's child age treatment.
  - Ad requests are limited to the General audiences (G) ad content rating.
  - Only non-personalized ads are requested.
  - The advertising identifier is not used. On iOS the app does not ask for permission to track, so the advertising identifier (IDFA) is not used. On Android the advertising ID permission is removed from the app.
  - If the child treatment and rating settings cannot be applied, the app does not request ads.
- Your photos, typed text, and wallpapers are not used for ads and are never sent to Google.
- Ad requests cannot be turned off with **Settings > Send usage statistics and crash reports**. A rewarded ad is not shown unless you choose to watch one.
- How Google uses information in ads: <https://policies.google.com/technologies/partner-sites>. Google Privacy Policy: <https://policies.google.com/privacy>

## 5. Data we do not collect
We do not collect personal information ourselves or keep it on any server. The app has no accounts, third-party sign-in, payments, or access to your location, contacts, camera, or microphone. Apart from Google Firebase in section 3 and Google AdMob in section 4, we do not share personal information with third parties or outsource its processing.

## 6. Service providers

| Provider | Purpose |
|---|---|
| Google LLC (Firebase Analytics, Firebase Crashlytics) | Usage statistics and crash reports |
| Google LLC (Google AdMob) | Ads (rewarded and banner) and ad fraud prevention |

## 7. International transfer
The data in sections 3 and 4 is sent over the internet while you use the app and is processed and stored on Google's servers.

- Recipient: Google LLC (contact: <https://support.google.com/policies/contact/general_privacy_form>)
- Countries: the United States and other countries where Google operates servers
- Data: the installation identifier, app events and fixed values, device/OS/app version, approximate region, and error information listed in section 3, and the IP address, device information, app-level or developer-level identifiers, ad activity, and diagnostic information listed in section 4
- When and how: sent over an encrypted connection while you use the app (the data in section 3 only if you turned it on in Settings)
- Purpose: usage statistics, finding and fixing errors, showing ads (rewarded and banner)
- Retention: according to the Google Analytics data retention setting and Google's policies
- How to opt out: the data in section 3 is not sent unless you turn on Settings > Send usage statistics and crash reports in the app, and turning it off again stops it. All features keep working when it is off. Ad-related transfers in section 4 cannot be turned off with this setting.

## 8. Retention and deletion
- We do not keep your photos or your work.
- Work and photo copies stored on your device are removed, along with settings, when you delete the app. Wallpaper images you saved to the Photos app (gallery) remain after the app is deleted; you can delete them in the Photos app.
- On iOS, app data may be included in iCloud or device backups you turn on; this follows your Apple account settings and we cannot access it. Android device backups follow your Google account settings.
- Data collected by Google Firebase and Google AdMob is retained and deleted under Google's policies.

## 9. Your rights
Because we hold no personal information, there is nothing to access, correct, or delete on our side. You can remove your work in the app. Usage statistics are off by default and can be turned on or off in Settings. Contact us with any questions.

## 10. Children
- Decoo has no age limit and can be used by children, including children under 14.
- The app does not ask for a name, age, date of birth, or contact details. We therefore cannot tell whether a user is a child, and we do not collect children's information separately.
- Because children under 14 also use the app, ads (section 4) are requested for all users with Google's child age treatment and the General audiences (G) ad content rating. Personalized ads are not requested and the advertising identifier is not used.
- Usage statistics and crash reports in section 3 are off from the start and are not sent unless someone turns them on in the app's Settings. A parent or guardian can check that this setting is off on the child's device, turn it off, and contact us with any questions.

## 11. Privacy officer and contact
- Privacy officer: Kwangsoo Kim
- Email: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 12. Changes
If this policy changes, we will post the update on this page and revise the effective date.
