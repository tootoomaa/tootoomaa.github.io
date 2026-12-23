---
# 수다판(Sudapan) 개인정보 처리방침 (공개 URL: https://tootoomaa.github.io/apps/Sudapan/privacy/)
# 원본: Sudapan 저장소의 docs/privacy-policy.md. 내용을 고칠 때는 원본을 먼저 고치고 이 파일 본문에 그대로 복사한다.
layout: app-doc
title: "수다판(Sudapan) 개인정보 처리방침 (Privacy Policy)"
lng_pair: id_apps_sudapan_privacy
meta_description: "수다판(Sudapan) 앱의 개인정보 처리방침입니다. Sudapan privacy policy."
on_site_search_exclude: true
---

# 수다판(Sudapan) 개인정보 처리방침 (Privacy Policy)

- 시행일: 2026년 12월 9일
- 적용 앱: 수다판(Sudapan) (iOS App Store / Google Play)
- 운영자: Kwangsoo Kim (개인 개발자)
- 문의: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)
- 한국어 → English 순서로 같은 내용을 실었습니다. (English version follows the Korean text.)

---

# 한국어

## 1. 수다판은 어떤 앱인가요
수다판은 내 주변 1km 안의 사람들이 쓴 짧은 글을 보고, 글·댓글·좋아요로 이야기를 나누는 위치 기반 게시판입니다. 글은 작성자 이름 없이 익명으로 보이고, 다른 사람에게는 글이 쓰인 곳까지의 거리(50m 단위)만 보입니다.

로그인하지 않아도 주변 글을 볼 수 있습니다. 글쓰기, 댓글, 좋아요, 신고, 작성자 차단은 로그인한 회원만 할 수 있습니다.

## 2. 수집하는 개인정보와 이용 목적

| 항목 | 언제 | 왜 | 보관 기간 |
|---|---|---|---|
| 로그인 식별자(Apple·카카오·네이버·Google이 주는 회원 고유 번호), 로그인 수단 | 회원가입·로그인 | 회원 확인, 부정 이용 방지, 계정 삭제 | 계정 삭제 시까지 |
| 이메일 주소 (Apple·카카오·Google이 제공하는 경우에만) | 회원가입·로그인 | 회원 확인 | 계정 삭제 시까지 |
| 글을 쓴 위치(정밀 좌표)와 그때의 위치 정확도 | 글쓰기 | 주변 1km 사람에게 글 보여 주기, 거리 계산 | 글과 함께 삭제(아래 4절) |
| 약관·위치정보 동의 기록: 앱 설치 ID(설치할 때 만드는 임의 번호), 동의한 문서 종류와 버전, 동의·철회 시각, 앱 버전, 플랫폼(iOS·Android) | 첫 실행 동의, 약관 개정 후 재동의, 철회 | 동의 사실 증빙, 현재 약관에 동의했는지 확인 | 회원은 계정 삭제 시까지. 로그인하지 않은 기기의 기록은 4절 |
| 목록을 볼 때의 현재 위치 | 주변 글 조회 | 주변 글 찾기 | 저장하지 않음(조회에만 사용) |
| 글·댓글 내용, 좋아요, 신고(유형·설명), 차단 목록 | 서비스 이용 중 | 게시판 제공, 신고 처리, 차단한 사람의 글 숨기기 | 4절 |
| 운영 정책 위반 기록(차단 사유 분류, 일시. 글 내용은 저장하지 않음), 이용 정지 기록 | 금칙어 필터·운영자 조치 시 | 반복 위반 제재 | 계정 삭제 시까지 |
| 접속 기록(IP 주소, 접속 일시 등) | 서버 이용 시 | 보안, 오류 확인 | 서비스 제공자(Supabase) 로그 보관 기준 |
| 앱 오류 정보(기기 모델, OS·앱 버전, 오류 내용) — Firebase Crashlytics | 앱 오류 발생 시 | 오류 수정 | 90일(Google 기준) |
| 사용 통계(화면 이동, 버튼 사용 같은 이벤트, 기기·OS 정보, 앱 인스턴스 ID) — Firebase Analytics | 앱 사용 중 | 서비스 개선 | 2개월(설정값) |

- **네이버 로그인**: 네이버 로그인 화면에서 이메일·성별 제공 동의를 묻더라도, 수다판은 네이버 회원 고유 번호만 저장하고 이메일과 성별은 저장하지 않습니다.
- **오류 정보·사용 통계에는 글·댓글 내용, 위치(좌표), 회원 식별자를 넣지 않습니다.** 광고 식별자(IDFA·광고 ID)는 수집하지 않으며, 다른 회사의 앱·웹사이트를 넘나드는 추적을 하지 않습니다.
- 사용 통계는 앱의 설정 > "사용 통계 보내기"에서 끌 수 있습니다.
- 위치 권한은 앱을 사용하는 동안에만 사용합니다. 백그라운드에서 위치를 받지 않습니다.
- **동의 기록**: 첫 실행 때 위치기반서비스 이용약관과 개인위치정보 수집·이용(만 14세 이상 확인 포함)에 동의하면, 앱 설치 ID로 동의 기록을 서버에 남깁니다. 로그인하면 그 기기의 동의 기록을 계정에 연결합니다. 설치 ID는 동의 기록에만 쓰며 광고나 추적에 쓰지 않습니다.

## 3. 위치정보
- 글을 쓸 때 기기의 정밀 위치(GPS)를 받아, 정확도가 50m 이내일 때만 글을 올립니다. 이 좌표는 서버에 글과 함께 저장됩니다.
- 다른 사람에게는 좌표가 아니라 "120m"처럼 50m 단위로 반올림한 거리만 보입니다. 글이 쓰인 정확한 위치는 작성자 본인만 설정 > 내가 쓴 글(지도)에서 볼 수 있습니다.
- 목록을 볼 때의 현재 위치는 주변 글을 찾는 데만 쓰고 저장하지 않습니다.
- 첫 실행 때 위치기반서비스 이용약관과 개인위치정보 수집·이용에 동의해야 주변 글을 볼 수 있습니다. 약관이 바뀌면 새 버전에 다시 동의해야 글을 쓸 수 있습니다.
- 위치정보 이용에 관한 자세한 내용은 [위치기반서비스 이용약관](/apps/Sudapan/location-terms/)을 따릅니다.

## 4. 보관과 파기
- **글**: 쓴 지 30일이 지나면 보이지 않고, 그 뒤 7일 안에 서버에서 삭제됩니다. 글을 지우면 바로 모두에게서 사라지고 5일 뒤 서버에서 삭제됩니다. 글이 삭제될 때 그 글의 위치, 댓글, 좋아요, 신고도 함께 삭제됩니다.
- **계정 삭제**: 앱의 설정 > 계정 삭제를 누르면 계정 정보와 내가 쓴 글·댓글·좋아요·신고·차단·위반 기록이 바로 삭제됩니다. Apple로 로그인한 경우 Apple 로그인 연결도 함께 해지합니다.
- **동의 기록**: 철회해도 기록은 지우지 않고 철회 시각을 남깁니다(동의 이력 증빙). 계정을 삭제하면 계정에 연결된 동의 기록도 함께 삭제됩니다. 로그인하지 않은 기기의 동의 기록은 설치 ID로만 남아 개인을 알아볼 수 없으며, 동의 증빙에 필요한 기간이 지나면 삭제합니다.
- 법령에 따라 보관해야 하는 정보가 있으면 그 기간 동안 따로 보관한 뒤 삭제합니다.
- 삭제된 정보는 복구할 수 없는 방법으로 파기합니다. 서비스 제공자의 백업에 남은 사본은 그 제공자의 백업 보관 주기가 지나면 삭제됩니다.

## 5. 처리 위탁
운영자는 서비스 제공을 위해 아래 업체에 개인정보 처리를 맡깁니다.

| 받는 곳 | 맡기는 일 |
|---|---|
| Supabase Inc. | 데이터베이스·회원 인증·서버 기능 (데이터 저장 위치: 대한민국 서울 리전) |
| Google LLC (Firebase) | 앱 오류 수집(Crashlytics), 사용 통계(Analytics) |

로그인할 때는 사용자가 고른 로그인 서비스(Apple, 카카오, 네이버, Google)가 각자의 방침에 따라 로그인을 처리합니다.

## 6. 국외 이전
Firebase로 보내는 오류 정보·사용 통계는 국외로 이전됩니다.

| 받는 곳 | 이전 국가 | 항목 | 시기·방법 | 목적 | 보관 기간 |
|---|---|---|---|---|---|
| Google LLC (privacy@google.com) | 미국 등 Google 데이터센터 소재국 | 2절의 앱 오류 정보, 사용 통계 | 앱 사용 중 네트워크로 전송 | 오류 수정, 서비스 개선 | 2절 표 |

국외 이전을 원하지 않으면 설정 > "사용 통계 보내기"를 끄면 됩니다. 오류 정보 전송은 앱 기능과 함께 동작하며, 원하지 않으면 앱 이용을 중단하고 계정을 삭제할 수 있습니다.

## 7. 제3자 제공
운영자는 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 따라 수사기관 등이 적법한 절차로 요구하는 경우는 예외입니다.

## 8. 이용자의 권리
- 내가 쓴 글은 설정 > 내가 쓴 글에서 확인하고 지울 수 있습니다.
- 언제든 설정 > 계정 삭제로 탈퇴할 수 있습니다.
- 그 밖에 개인정보 열람·정정·삭제·처리정지를 원하면 아래 문의처로 연락해 주세요. 지체 없이 처리합니다.
- 위치 권한과 알림 권한은 기기 설정에서 언제든 끌 수 있습니다.

## 9. 아동
수다판은 만 14세 이상만 이용할 수 있으며, 첫 실행 동의 화면에서 만 14세 이상임을 확인받습니다. 만 14세 미만 아동의 개인정보는 수집하지 않으며, 알게 되면 바로 삭제합니다.

## 10. 안전성 확보 조치
- 서버와의 통신은 암호화(HTTPS)합니다.
- 데이터베이스는 행 단위 접근 제어로 본인 정보만 읽고 쓸 수 있게 하고, 관리 권한은 운영자로 제한합니다.
- 다른 사람에게 정밀 위치를 보내지 않고 거리만 계산해 보냅니다.

## 11. 개인정보 보호책임자와 문의
- 개인정보 보호책임자 겸 위치정보 관리책임자: Kwangsoo Kim
- 이메일: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

개인정보 침해에 관한 신고나 상담은 아래 기관에 할 수 있습니다.
- 개인정보침해신고센터(한국인터넷진흥원): 국번 없이 118, privacy.kisa.or.kr
- 개인정보분쟁조정위원회: 1833-6972, www.kopico.go.kr
- 대검찰청 사이버수사과: 국번 없이 1301, www.spo.go.kr
- 경찰청 사이버수사국: 국번 없이 182, ecrm.police.go.kr

## 12. 변경
이 방침이 바뀌면 이 페이지에 게시하고 시행일을 갱신합니다. 수집 항목이나 목적이 바뀌는 등 중요한 변경은 앱 안에서도 알립니다.

---

# English

- Effective date: December 9, 2026
- Applies to: Sudapan (iOS App Store / Google Play)
- Operator: Kwangsoo Kim (individual developer)
- Contact: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 1. About Sudapan
Sudapan is a location-based board where you read short posts written within 1 km of you and talk through posts, comments and likes. Posts are anonymous, and other people see only the distance to where a post was written, rounded to 50 m.

You can read nearby posts without signing in. Writing, commenting, liking, reporting and blocking require signing in.

## 2. Data we collect and why

| Data | When | Why | Retention |
|---|---|---|---|
| Sign-in identifier (member ID from Apple, Kakao, Naver or Google) and sign-in method | Sign-up / sign-in | Identify members, prevent abuse, delete accounts | Until account deletion |
| Email address (only if Apple, Kakao or Google provides it) | Sign-up / sign-in | Identify members | Until account deletion |
| Precise location where a post was written, and its accuracy | Writing a post | Show the post to people within 1 km, calculate distance | Deleted with the post (section 4) |
| Consent records: app install ID (a random number created at install), document type and version, time of consent and withdrawal, app version, platform (iOS/Android) | First-launch consent, re-consent after terms change, withdrawal | Proof of consent, checking consent to current terms | Members: until account deletion. Devices never signed in: section 4 |
| Current location while browsing | Loading nearby posts | Find nearby posts | Not stored |
| Posts, comments, likes, reports (reason and description), block list | While using the app | Provide the board, handle reports, hide blocked authors | Section 4 |
| Policy violation records (category and time, not content) and suspensions | When the filter or the operator acts | Sanctions for repeated violations | Until account deletion |
| Access logs (IP address, time) | When using the server | Security, troubleshooting | Per Supabase log retention |
| Crash data (device model, OS and app version, error details) — Firebase Crashlytics | When the app crashes | Fix bugs | 90 days (Google) |
| Usage statistics (events such as screen views and button use, device/OS info, app instance ID) — Firebase Analytics | While using the app | Improve the service | 2 months (configured) |

- **Naver sign-in**: Even if Naver's consent screen asks about email and gender, Sudapan stores only your Naver member ID, not your email or gender.
- **Crash data and usage statistics never include post or comment text, coordinates, or your member ID.** We do not collect the advertising identifier (IDFA / Advertising ID) and do not track you across other companies' apps or websites.
- You can turn off usage statistics in Settings > "Send usage statistics".
- Location is used only while the app is in use, never in the background.
- **Consent records**: When you agree to the Location-Based Service Terms and to the collection and use of personal location information (including confirming you are 14 or older) at first launch, we record the consent on the server under the app's install ID. When you sign in, that device's consent records are linked to your account. The install ID is used only for consent records, never for ads or tracking.

## 3. Location
- When you write a post, the app gets your precise (GPS) location and posts only if the accuracy is within 50 m. These coordinates are stored on the server with the post.
- Other people see only the distance rounded to 50 m (for example "120 m"), never coordinates. Only you can see the exact spot of your posts, in Settings > My posts (map).
- Your current location while browsing is used only to find nearby posts and is not stored.
- You must agree to the Location-Based Service Terms and to the collection and use of personal location information at first launch to see nearby posts. When the terms change, you must agree to the new version before writing.
- See the [Location-Based Service Terms](/apps/Sudapan/location-terms/) (Korean) for details.

## 4. Retention and deletion
- **Posts** stop being shown 30 days after they are written and are deleted from the server within the following 7 days. When you delete a post, it disappears for everyone immediately and is deleted from the server 5 days later. Its location, comments, likes and reports are deleted with it.
- **Account deletion**: Settings > Delete account immediately deletes your account and your posts, comments, likes, reports, blocks and violation records. If you signed in with Apple, we also revoke the Sign in with Apple link.
- **Consent records**: Withdrawing consent records the withdrawal time instead of deleting the record (proof of consent history). Deleting your account deletes the consent records linked to it. Records from devices that never signed in are kept only under the install ID, which does not identify you, and are deleted once no longer needed as proof of consent.
- If a law requires us to keep some data, we keep it separately for that period and then delete it.
- Copies in our providers' backups are removed when their backup retention period ends.

## 5. Service providers

| Provider | Purpose |
|---|---|
| Supabase Inc. | Database, authentication and server functions (data stored in the Seoul, South Korea region) |
| Google LLC (Firebase) | Crash reporting (Crashlytics), usage statistics (Analytics) |

The sign-in service you choose (Apple, Kakao, Naver or Google) handles sign-in under its own policy.

## 6. International transfer
Crash data and usage statistics sent to Firebase are transferred to Google LLC (privacy@google.com) in the United States and other countries where Google has data centers, over the network while you use the app, to fix bugs and improve the service, and kept as listed in section 2. To stop the transfer of usage statistics, turn off Settings > "Send usage statistics". Crash reporting is part of the app; if you do not want it, you can stop using the app and delete your account.

## 7. Sharing with third parties
We do not share personal information with third parties, except when legally required by a lawful request from authorities.

## 8. Your rights
- See and delete your posts in Settings > My posts.
- Delete your account anytime in Settings > Delete account.
- For other requests to access, correct, delete or stop processing your data, contact us and we will respond without delay.
- You can turn off location and notification permissions anytime in your device settings.

## 9. Children
Sudapan is only for people aged 14 and over; the first-launch consent screen asks you to confirm this. We do not knowingly collect information from children under 14 and will delete it if we learn of it.

## 10. Security
- All communication with the server is encrypted (HTTPS).
- Row-level access control lets you read and write only your own data; administrative access is limited to the operator.
- Precise locations are never sent to other people; only distances are.

## 11. Privacy officer and contact
- Privacy officer and location information officer: Kwangsoo Kim
- Email: [tootoomaa@gmail.com](mailto:tootoomaa@gmail.com)

## 12. Changes
If this policy changes, we will post the update on this page and revise the effective date. Important changes, such as new data or purposes, will also be announced in the app.
