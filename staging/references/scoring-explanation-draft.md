# V2 scoring — 3 sawaalon ka detail me jawab (draft explanation)

Status: v0.4.0 — published 2026-11-30. Prepared 2026-11-26 for
the 3 questions Avinash deferred on 2026-11-25 22:23Z ("ye mujhe detail me
samjhana par abhi nahi end me"). Source: `staging/references/scoring.md`
(formula v1) — numbers below are the verified ones from that file.
Nothing here is locked until he answers.

## Pehle, formula ek line me

100 se start. Har FAIL −5. Har WARN −2. V2-300 FAIL −15 (5 ki jagah, uske
upar nahi). Part A identity FAIL (V2-001–V2-007) −10 (5 ki jagah) AUR
final score 49 se upar nahi ja sakta, chahe hisaab kuch bhi kahe. Floor 0
— score kabhi 0 se neeche nahi.

Verified examples (2026-11-26):
- Slop fixture: 21 FAIL (ek V2-300) + 10 WARN = 20×5 + 15 + 10×2 = 135
  off 100 → floor 0. Grade: "Slop — rebuild the identity first".
- Clean fixture: 0 FAIL, 0 WARN → 100/100. Grade: "V2 Ready — ship it".
- Live Raycast-like page: 10 FAIL (ek V2-300) = 9×5 + 15 = 60 off →
  40/100. Grade: "Slop — rebuild the identity first".

Grade bands (proposal, not locked): 90–100 "V2 Ready — ship it",
75–89 "Good — fix the FAILs", 50–74 "Needs work", 0–49 "Slop —
rebuild the identity first".

Score "mechanical" hai — sirf woh ginta hai jo script check karta hai.
Agent checks (identity, taste, live-link hover, mobile 375px) usko aur
neeche le ja sakte hain. Example: 92 score wali page agar identity fail
kare to 49 pe cap ho jati hai — 92 nahi rehti.

## Sawaal 1 — V2-300: −15 total ya −20?

V2-300 = code breadcrumbs (mono-font `home / products / item` trails).
Avinash ne isko sabse strong slop signal kaha hai, isliye iska penalty
sabse bada hai.

- **−15 total (aaj ka proposal):** V2-300 FAIL ki keemat 15 hai, 5 ki
  jagah. Matlab ek breadcrumb = 3 normal FAIL ke barabar.
- **−20 total (−15, 5 ke upar):** V2-300 FAIL ki keemat 20 hai. Matlab
  ek breadcrumb = 4 normal FAIL ke barabar.

Farq kab dikhta hai — do examples:
- Sirf ek V2-300 FAIL, aur kuch nahi: −15 → 85; −20 → 80. Dono "Good"
  grade me — grade same, number alag.
- V2-300 + 2 aur FAIL: −15 → 100−15−10 = 75 ("Good", bilkul line pe);
  −20 → 100−20−10 = 70 ("Needs work" — grade badal gaya).

Lean: −15 total rakhna. Wajah: −15 already normal FAIL se 3× hai, aur
"strongest signal" ka kaam kar deta hai. −20 pe ek hi breadcrumb wali
page 80 pe aa jati hai — matlab ek galti chaar galtiyon jitni bhaari,
jo thoda zyada sakht lagta hai. (Script me badlav: ek line.)

## Sawaal 2 — Part A identity FAIL: cap 49 ya outright 0?

Part A (V2-001–V2-007) = identity: type voice, spacing system, colour
logic — page ki apni pehchan. Proposal kehta hai: koi bhi Part A FAIL ho
to score 49 se upar nahi ja sakta.

- **Cap 49 (aaj ka proposal):** Page ki pehchan nahi hai to grade
  "Slop" hi milega, lekin number batayega ki baaki sab kaisa tha.
  Example: ek Part A FAIL aur kuch nahi → hisaab 100−10 = 90, phir cap
  49. Matlab: "identity banao pehle, baaki sab theek hai."
- **Outright 0:** Koi bhi Part A FAIL ho to score seedha 0. Example:
  wahi page → 0. Matlab: "pehchan nahi hai to page zero hai, chahe
  baaki sab perfect ho."

Farq ranking me dikhta hai: cap 49 wali page ek 20-FAIL wali page (0)
se upar rehti hai — dono "Slop" grade me hain, lekin number batata hai
kaunsi pehle theek ho sakti hai. Outright 0 dono ko barabar kar deta
hai — identity-gum page aur poori tarah tooti page me koi farq nahi
bachta.

Lean: cap 49 rakhna. Wajah: Part A fail hona "pehchan nahi hai" hai,
"sab kuch toota hua" nahi — aur cap already grade ko Slop me gira deta
hai, to 0 karne se grade nahi badalta, sirf number ki jaankari khatm
hoti hai. (Script me badlav: cap wali line; agent wali report me bhi.)

## Sawaal 3 — Grade bands 90 / 75 / 50 theek hain?

Band ka matlab FAIL ki ginti me:
- 90+ ("ship it") = zyada se zyada 2 FAIL (ya 5 WARN). 2 FAIL khule hon
  to bhi page "ship it" kehlata hai.
- 75+ ("Good — fix the FAILs") = zyada se zyada 5 FAIL.
- 50+ ("Needs work") = zyada se zyada 10 FAIL.
- 0–49 ("Slop") = 11+ FAIL, ya koi Part A FAIL, ya bahut zyada WARN.

Sawaal ye hai: kya 90 pe "ship it" bolna theek hai jab 2 FAIL abhi bhi
khule hon? Options:
- **Keep 90/75/50 (lean):** v1 ke liye theek — "Good" band khud kehta
  hai "fix the FAILs", to koi FAIL chhupa nahi rehta; aur bands ko asli
  client pages pe test karke baad me sakht kiya ja sakta hai.
- **Stricter, e.g. 95/80/60:** "ship it" sirf 1 FAIL tak; 95 ka matlab
  hai 90–94 wali pages ab "Good" me girengi.
- **Looser, e.g. 85/70/45:** zyada pages "ship it" me aa jayengi —
  iski sifarish nahi, kyunki V2 ka kaam hi sakht hona hai.

## Uske 3 jawab chahiye (ek line me)

1. V2-300: −15 total ya −20 total?
2. Part A FAIL: cap 49 ya outright 0?
3. Bands: 90/75/50 rakhein, ya sakht (95/80/60), ya kuch aur?

Jawab aate hi scoring.md + `scripts/check.mjs` dono ek saath badlenge
— formula aur script hamesha ek saath change hote hain.
