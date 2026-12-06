---
# MyPetCare 앱 개인정보 처리방침 (스토어 등록용 공개 URL: https://tootoomaa.github.io/apps/MyPetCare/privacy/)
# 원본: MyPetCare 저장소의 docs/privacy-policy.md. 내용을 고칠 때는 원본을 먼저 고치고 이 파일 본문에 그대로 복사한다.
layout: privacy-policy
title: "MyPetCare 개인정보 처리방침 (Privacy Policy)"
lng_pair: id_apps_mypetcare_privacy
meta_description: "MyPetCare 앱의 개인정보 처리방침입니다. MyPetCare privacy policy."
on_site_search_exclude: true
---

# MyPetCare 개인정보 처리방침 (Privacy Policy)

- 시행일: 2026년 12월 1일 (※ 게시일에 맞춰 수정)
- 적용 앱: MyPetCare (iOS App Store / Google Play)
- 한국어 → English 순서로 같은 내용을 실었습니다. (English version follows the Korean text.)

---

# 한국어

MyPetCare(이하 "앱")는 반려동물의 호흡수·체중·증상·일정·산책을 기록하는 앱입니다.
이 방침은 앱이 어떤 정보를 다루고, 어디에 저장하며, 누구에게 전달되는지 설명합니다.

## 1. 요약

- 계정 가입·로그인이 **없습니다**. 이름, 이메일, 전화번호를 받지 않습니다.
- 반려동물과 기록 데이터는 **내 기기 안에만** 저장됩니다. 개발자 서버로 보내지 않습니다.
- **광고가 없고**, 광고 ID(IDFA·AAID)를 쓰지 않으며, 사용자를 추적하지 않습니다.
- 개인정보를 **판매하거나 제3자에게 제공하지 않습니다**.
- 앱 안정성 개선을 위해 **오류 보고(Firebase Crashlytics)** 와 **사용 통계(Firebase Analytics)** 를 보냅니다. 둘 다 설정에서 끌 수 있습니다.

## 2. 기기에 저장되는 정보 (개발자에게 전송되지 않음)

아래 정보는 사용자가 입력하거나 허용한 경우에만 만들어지며, 기기 내부 데이터베이스와 파일에 저장됩니다.

| 정보 | 용도 |
| --- | --- |
| 반려동물 정보(이름, 종, 생일, 몸무게 등) | 반려동물별 기록 관리 |
| 호흡수·체중·증상 기록, 메모 | 기록 조회, 통계·추이 표시 |
| 반려동물·증상 사진 | 프로필·증상 기록 첨부 |
| 일정(병원·접종·투약 등) | 일정 관리, 알림 |
| 산책 기록(시간, 거리, 이동 경로) | 산책 기록과 지도 표시 |
| 앱 설정(언어, 화면 모드, 알림 등) | 앱 동작 설정 |

- 앱을 삭제하면 이 정보도 함께 삭제됩니다. 기기 백업(iCloud·Google 백업 등)을 켠 경우 해당 서비스의 정책에 따라 백업본이 남을 수 있습니다.

## 3. 앱이 요청하는 권한

모든 권한은 해당 기능을 쓸 때 요청하며, 허용하지 않아도 나머지 기능은 사용할 수 있습니다. 허용 여부는 기기 설정에서 언제든 바꿀 수 있습니다.

| 권한 | 사용 목적 |
| --- | --- |
| 카메라 | 반려동물·증상 사진 촬영 |
| 사진 보관함 | 반려동물·증상 사진 선택 |
| 위치(앱 사용 중) | 산책 중 이동 경로 기록과 지도 표시. 산책을 시작했을 때만 사용하며, 경로는 기기에만 저장됩니다. Android 는 산책 기록이 유지되도록 포그라운드 서비스(위치)를 사용합니다 |
| 캘린더 | 설정에서 "캘린더 동기화"를 켠 경우 반려동물 일정을 기기 캘린더에 추가·수정·삭제 |
| 알림 | 측정 리마인더·일정 알림 |

- 캘린더 동기화를 켜면 기기 캘린더에 들어간 일정은 사용자의 캘린더 계정(예: iCloud, Google 캘린더)이 동기화할 수 있으며, 이 부분은 해당 서비스의 정책을 따릅니다.

## 4. 외부로 전송되는 정보

앱은 아래 Google Firebase 서비스를 사용합니다. 반려동물 이름·기록 값·메모·사진·위치(산책 경로)는 **보내지 않습니다**.

### 4.1 오류 보고 (Firebase Crashlytics)

- 목적: 앱이 멈추거나 오류가 난 원인을 파악해 고치기 위함
- 보내는 정보: 오류 발생 시점의 호출 기록(스택 트레이스), 앱 버전, 기기 모델, OS 버전, 메모리·저장공간 등 기기 상태, Firebase 설치 ID(앱 설치 단위의 임의 식별자)
- 사용자 ID, 반려동물 정보, 기록 내용은 포함하지 않습니다.

### 4.2 사용 통계 (Firebase Analytics)

- 목적: 어떤 기능이 많이 쓰이는지 파악해 앱을 개선하기 위함
- 보내는 정보: 앱 최초 실행·세션·업데이트 같은 기본 이벤트, 조회한 화면 이름, 일부 기능 이벤트(예: 새 기능 안내 클릭), 기기 모델·OS·앱 버전·언어, IP 주소로 추정한 대략적 지역, 앱 설치 단위 임의 식별자
- 광고 ID 를 수집하지 않고, 사용자 ID 를 설정하지 않으며, 이벤트와 사용자 속성에 반려동물 이름·메모·기록 값을 넣지 않습니다. 반려동물 수·종류, 기능 사용 여부, 측정 습관 구간, 백업 여부, 화면 설정(글자 크기·테마)처럼 구간으로 나눈 정보는 사용자 속성으로 보낼 수 있습니다.

### 4.3 끄는 방법

- 설정 > 개인정보 에서 "오류 진단"과 "사용 통계 보내기"를 각각 끌 수 있습니다. 끄면 이후로는 전송하지 않습니다.

### 4.4 제3자 처리

- 위 정보는 Google LLC(Firebase)가 처리자로서 수집·보관합니다. Google 은 해당 정보를 서비스 제공 목적으로 처리하며, 자세한 내용은 아래 문서를 참고하세요.
  - Firebase 개인정보 보호 및 보안: https://firebase.google.com/support/privacy
  - Google 개인정보처리방침: https://policies.google.com/privacy
- 정보는 Google 서버가 있는 국가(미국 등 한국 밖 포함)에서 처리될 수 있습니다.

## 5. 사용자가 직접 하는 공유·백업

- "백업 파일 만들기"로 만든 파일(반려동물·기록·사진 포함 가능)과 내보내기·공유한 이미지·파일은 **사용자가 고른 곳**(파일 앱, 메신저, 클라우드 등)으로만 이동합니다. 개발자는 이 파일을 받지 않습니다.
- 파일을 보낸 뒤의 보관·이용은 사용자가 고른 서비스의 정책을 따릅니다.

## 6. 보유 기간과 삭제

- 기기 내 정보: 사용자가 삭제하거나 앱을 지울 때까지 보관합니다. 설정에서 기록·반려동물을 삭제할 수 있습니다.
- 오류 보고·사용 통계: Firebase 콘솔에 설정된 보존 기간 동안 보관된 뒤 삭제됩니다.
- 개발자는 사용자를 식별할 수 있는 정보를 갖고 있지 않아, 이름·이메일 등으로 특정인의 통계 데이터를 찾아 삭제하기는 어렵습니다. 앱을 삭제하고 전송을 끄면 새 데이터가 쌓이지 않습니다.

## 7. 어린이

이 앱은 만 14세 미만(미국 COPPA 기준 만 13세 미만) 아동을 대상으로 하지 않으며, 아동의 개인정보를 의도적으로 수집하지 않습니다.

## 8. 사용자의 권리

- 기기에 저장된 정보는 앱 안에서 직접 열람·수정·삭제할 수 있습니다.
- 개인정보의 열람·정정·삭제·처리정지에 관한 문의는 아래 연락처로 보내 주세요. 지체 없이 답하겠습니다.
- 사용 통계와 오류 보고는 설정에서 언제든 끌 수 있습니다.

## 9. 안전성 확보

- 반려동물·기록 데이터는 서버로 보내지 않고 기기에 저장합니다.
- 외부 전송은 HTTPS 등 암호화된 연결로 이뤄집니다.
- 기기 분실에 대비해 기기 잠금 설정을 권장합니다.

## 10. 의료 정보에 관한 안내

앱의 호흡수 참고 기준과 기록·통계는 보호자의 관찰을 돕기 위한 참고용이며 수의사의 진단·치료를 대신하지 않습니다. 반려동물의 상태가 걱정되면 수의사와 상담하세요.

## 11. 방침의 변경

이 방침이 바뀌면 시행일을 고쳐 이 페이지에 게시합니다. 수집 항목이 늘어나는 등 중요한 변경은 앱 안 공지 등으로 알립니다.

## 12. 문의

- 개발자: tootoomaa
- 이메일: mypetcare.support@gmail.com

## 13. 오픈소스 라이선스

앱에 사용된 오픈소스 라이브러리와 글꼴의 라이선스는 앱의 설정 > 오픈소스 라이선스 에서 확인할 수 있습니다.

---

# English

**Effective date:** December 1, 2026 (※ update on the publication date)
**Applies to:** MyPetCare (iOS App Store / Google Play)

MyPetCare ("the App") lets you log your pet's breathing rate, weight, symptoms, schedules and walks.
This policy explains what information the App handles, where it is stored, and who receives it.

## 1. Summary

- There is **no account or sign-in**. We do not collect your name, email or phone number.
- Pet and record data is stored **only on your device**. It is not sent to our servers.
- The App contains **no ads**, does not use advertising IDs (IDFA/AAID), and does not track you.
- We **do not sell or share** personal information with third parties.
- To improve stability, the App sends **crash reports (Firebase Crashlytics)** and **usage statistics (Firebase Analytics)**. You can turn both off in Settings.

## 2. Information stored on your device (not sent to us)

This information exists only if you enter it or grant access, and is stored in the App's on-device database and files.

| Information | Purpose |
| --- | --- |
| Pet profile (name, species, birthday, weight, etc.) | Managing records per pet |
| Breathing rate, weight and symptom records, notes | Viewing records, statistics and trends |
| Pet and symptom photos | Profile pictures, symptom attachments |
| Schedules (vet visits, vaccinations, medication, etc.) | Schedule management and reminders |
| Walk records (time, distance, route) | Walk history and map display |
| App settings (language, theme, notifications, etc.) | App behavior |

- Deleting the App deletes this data. If device backups (iCloud, Google backup, etc.) are enabled, copies may remain according to that service's policy.

## 3. Permissions the App requests

Each permission is requested only when you use the related feature. You can still use the rest of the App if you decline, and you can change your choice in your device settings at any time.

| Permission | Purpose |
| --- | --- |
| Camera | Taking pet and symptom photos |
| Photo library | Choosing pet and symptom photos |
| Location (while using the app) | Recording and showing your walk route. Used only while a walk is in progress; the route is stored only on your device. On Android, a foreground location service keeps the walk recording running |
| Calendar | When you turn on Calendar Sync in Settings, adds, updates and deletes pet events in your device calendar |
| Notifications | Measurement reminders and schedule alerts |

- Events added to your device calendar may be synced by your calendar account (e.g., iCloud, Google Calendar), which is governed by that service's policy.

## 4. Information sent off your device

The App uses the Google Firebase services below. Pet names, record values, notes, photos and location (walk routes) are **not sent**.

### 4.1 Crash reports (Firebase Crashlytics)

- Purpose: finding and fixing the cause of crashes and errors
- Data sent: stack traces at the time of the error, app version, device model, OS version, device state such as memory and storage, and a Firebase installation ID (a random per-install identifier)
- No user ID, pet information or record contents are included.

### 4.2 Usage statistics (Firebase Analytics)

- Purpose: understanding which features are used so we can improve the App
- Data sent: basic events such as first open, sessions and app updates; names of screens viewed; a few feature events (e.g., tapping a "what's new" notice); device model, OS, app version and language; approximate region inferred from IP address; a random per-install identifier
- The App does not collect advertising IDs, does not set user IDs, and does not put pet names, notes or record values into events or user properties. It may send bucketed information as user properties, such as the number and species of pets, which features are on, measurement-habit ranges, whether a backup exists, and display settings (font size, theme).

### 4.3 How to turn them off

- In Settings > Privacy, you can turn off "Error diagnostics" and "Send usage statistics" separately. Nothing is sent after you turn them off.

### 4.4 Third-party processing

- This information is collected and stored by Google LLC (Firebase) as a processor. Google processes it to provide the service. See:
  - Privacy and Security in Firebase: https://firebase.google.com/support/privacy
  - Google Privacy Policy: https://policies.google.com/privacy
- Information may be processed in countries where Google operates servers, including outside your country (such as the United States).

## 5. Sharing and backups you initiate

- Backup files you create (which may include pets, records and photos) and images or files you export or share go **only where you choose** (Files, messaging apps, cloud storage, etc.). We do not receive these files.
- How the receiving service stores or uses them is governed by that service's policy.

## 6. Retention and deletion

- On-device data: kept until you delete it or uninstall the App. You can delete records and pets in the App.
- Crash reports and usage statistics: kept for the retention period configured in the Firebase console, then deleted.
- We hold no information that identifies you personally, so we cannot look up a specific person's statistics by name or email. Uninstalling the App and turning off sending stops new data from being collected.

## 7. Children

The App is not directed to children under 14 (under 13 for U.S. COPPA purposes), and we do not knowingly collect personal information from children.

## 8. Your rights

- You can view, edit and delete data stored on your device directly in the App.
- To ask about access, correction, deletion or restriction of personal information, contact us below. We will respond without undue delay.
- You can turn off usage statistics and crash reports in Settings at any time.

## 9. Security

- Pet and record data is stored on your device and not sent to a server.
- Data sent off the device uses encrypted connections such as HTTPS.
- We recommend setting a device lock in case your device is lost.

## 10. Medical information notice

The App's breathing-rate reference, records and statistics are for a pet owner's reference and do not replace a veterinarian's diagnosis or treatment. If you are worried about your pet's condition, consult a veterinarian.

## 11. Changes to this policy

If this policy changes, we will update the effective date and post it on this page. For significant changes, such as collecting additional data, we will notify you in the App.

## 12. Contact

- Developer: tootoomaa
- Email: mypetcare.support@gmail.com

## 13. Open-source licenses

Licenses for the open-source libraries and fonts used in the App are available in the App under Settings > Open-source licenses.
