# autofill-noitu.fun · v2.0.0

Practice Vietnamese word puzzles on **Android** or in **Chrome and Edge**. autofill-adr and autofill-ext share a dictionary of 163,175 entries and use Vietnamese clues to rank suggestions. You can practice offline, review an answer, or let the assistant fill an answer field on a page that permits automation.

[Releases](https://github.com/huybuitranquang/autofill-noitu.fun/releases) · [Report a problem](https://github.com/huybuitranquang/autofill-noitu.fun/issues) · [Project license](LICENSE)

> **Upgrading from the script?** The Android app runs inside its own WebView. It needs neither AutoJs6 nor a screen capture session. The old JS script belongs to the earlier Android workflow.

## Choose your platform

| | Android | Desktop |
| --- | --- | --- |
| App | autofill-adr | autofill-ext |
| Package | APK for Android 8.0+ with an up-to-date System WebView | Manifest V3 extension for Chrome or Edge |
| Practice | Open the app | Open the extension and select **Đấu Bot 60 giây và luyện tập** |
| Web use | Open an HTTPS page inside the app | Activate the extension on the current tab |
| Pause | Tap the pause button. The compact bar stays active. | Collapse the panel with **−**. Expand it to resume. |

## What changed in 2.0.0

- Both platforms now use the same Nối từ filter. It starts with 17,002 two-syllable entries selected from a larger pool of 79,480. The full dictionary also contains single words, longer expressions, names and spelling variants.
- A clear rejection can trigger **one retry** in Nối từ. After two rejected submissions on the same prompt, automatic submission stops. If no eligible answer remains, the assistant can use the current round’s **Bỏ qua** button.
- Enable **Chỉ gửi từ đã được chấm đúng** to limit automatic Nối từ submissions to answers previously accepted on that site. Confirm a new suggestion yourself the first time. The setting does not disable skipping.
- Both builds check for waiting rooms, result screens and exit confirmations, including prompts split over multiple lines. Typing in the answer field stops pending automatic submissions for that question.
- Vá từ uses additional clues to distinguish answers that share a pattern. For example, the same pattern can mean *cầu chì* in an electrical circuit or *cầu cứu* in a call for help.

## Install

### Android

1. Choose the Android APK (`autofill-adr-2.0.0.apk`) from the [release assets](https://github.com/huybuitranquang/autofill-noitu.fun/releases) and check the build notes before installing.
2. Open **autofill-adr**. The first screen is offline practice. Choose a mode at the top and tap **Câu tiếp** to change the question.
3. For permitted web use, tap **Mở web**, enter an HTTPS address, then tap **Bật bảng** after the page loads. The app reads text inside this WebView. It cannot control an external browser.

**Already using 1.4.0?** The standalone test APK uses the separate application ID `vn.noinhanh.mobile.v2`. It keeps the old installation and its data intact. Your learned words do not transfer automatically. An in-place update uses `vn.noinhanh.mobile` and must be signed with the original release key.

### Chrome or Edge

1. Extract `autofill-ext-2.0.0.zip` and keep the extracted folder in a permanent location.
2. Open `chrome://extensions` or `edge://extensions`, enable **Developer mode**, and click **Load unpacked**.
3. Select the **autofill-ext** folder containing `manifest.json`. If you already installed a previous version this way, update the existing folder and click **Reload** on its extension card.
4. Refresh the page. Open the extension and choose **Bật tự điền trên tab này**. Use **1**, **2** or **3** to pick a suggestion. Press **×** to close the panel.

To practice without installing the extension, open `ThuNgay.html` inside the extracted folder. The standalone practice page has its own saved data.

## How each mode works

| Mode | Example | Default behavior |
| --- | --- | --- |
| Nối từ | công thức → thức ăn | Matches the exact last syllable, remembers played phrases and can submit automatically. |
| Ghép chữ | ụ a c l L m → lục lam | Fills the first matching suggestion. Automatic submission has a separate switch and starts off. |
| Vá từ | `C___ B__` + a warning about danger → cảnh báo | Uses letter positions, gaps and the clue. Review the suggestion and send it yourself. |
| Cảnh sát chính tả | chỉn chu or chỉnh chu | Checks the choices against the dictionary and common mistakes. Turn off **Tự chọn** to choose manually. |

**Vua Tiếng Việt** switches among all four modes. When auto-detection misses the prompt, tap **Quét lại**. Turn off **Tự tìm đề và ô đáp** to select the prompt or field manually.

### Review before submitting

Nối từ starts with automatic submission enabled. Turn off its **Tự gửi** switch to keep control of submissions and skips. In Ghép chữ, turn off **Bỏ qua và học** as well if you want to handle unknown questions yourself. Tapping a spelling choice may submit it immediately.

When learning is enabled for Ghép chữ, the assistant looks for a newly revealed answer after a skip. It saves the answer only if the letters, accents and repeated tiles match. Use **Ván mới** to clear the current game history. **Xóa bộ nhớ** clears the saved Nối từ verdicts for the current site.

## Permissions and data

- **Android** requests `android.permission.INTERNET`. It uses the built-in WebView and does not request Accessibility, screen capture or system overlay permissions. Websites can set cookies and access words saved in their own local storage.
- **Desktop** uses `activeTab`, `scripting` and `storage`. The panel runs on a tab you activate. Saved puzzle answers stay in the extension profile and Nối từ verdicts are separated by site.
- The two builds do not synchronize learned words. Keep personal information out of custom word lists. Recognition depends on accessible page text, so image-only puzzles and some embedded frames may not work.

## Scope and attribution

Use the offline practice tools or sites where automation is permitted. This is an independent project. Review the [Noitu.fun terms](https://www.noitu.fun/dieu-khoan-su-dung) before using external sites. A dictionary match does not guarantee acceptance by a particular game.

The repository’s [MIT license](LICENSE) covers the project code. Bundled dictionaries, definitions and model data retain their own notices, including Apache 2.0 and CC BY-SA 4.0. See **NGUON-DU-LIEU.txt**, **HUONG-DAN.txt** and **LICENSE-Underthesea.txt** in the packages for sources and attribution.
