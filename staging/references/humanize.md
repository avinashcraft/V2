# Humanize: how AI writing gets spotted, and how to write like a person

This is V2's working guide to human-sounding copy. It tells you how detectors spot machine writing, what actually fixes it, and where V2's own checks stop. It is written for anyone who writes repo copy, a README, a report, or page text with V2. The bar is simple. A real person wrote it, or it reads like one did.

## 1. How detectors spot AI writing

Detectors don't read meaning. They read patterns. Five signals do most of the work, and every public detector keys on some mix of them. You need to know all five, because a draft that fails one of them fails the panel.

**Perplexity: how predictable is each next word.** A language model picks likely words. Its own text is smooth. Every next word is the obvious one. Your text takes odd turns. That's the whole difference. GLTR, built at MIT-IBM and Harvard in 2019, shows it word by word. It colors each token by how predictable it is under a model. Green means the model would have picked it. A page that runs green all the way down reads machine-made, and you can see it in seconds. DetectGPT, from Stanford in 2023, pushes the same idea further. It rewrites your passage a dozen ways with a second model, then scores your original against the rewrites. Model text sits on a small peak. Small rewrites fall off it. Human text doesn't. On fake news from GPT-NeoX-20B, that test moved AUROC from 0.81 to 0.95. Fast-DetectGPT runs the same check about 340 times faster. Binoculars, from ICML 2024, compares two related models instead. It catches over 90 percent of ChatGPT samples at a 0.01 percent false positive rate.

**Burstiness: do your sentence lengths vary.** You mix short bursts with long runs. Models write even. GPTZero's public write-up names perplexity and burstiness as its two signals. Our own panel, detect.py, wants your sentence-length variation at 0.55 or more. Below 0.35 it flags your text outright. Read your draft out loud. If every sentence lands the same way, you've got the problem, and you can hear it.

**Stock vocabulary.** Models lean on the same filler words, and you can count them. Our lexicon, slop.json, holds 154 of them: 96 words and 58 phrases. Delve, seamless, unlock. Openers like "in today's fast-paced world". A detector that counts these per 100 words will catch most AI drafts before it reads a single sentence. Run the count on your own draft. You'll be surprised how fast they add up.

**Typographic fingerprint.** Your keyboard never types a zero-width space. It never types a word joiner or a soft hyphen. It rarely types curly quotes, and it never types an em dash three times in one paragraph by accident. detect.py counts invisible characters, em dashes, curly quotes, ellipses, and hard spaces per 1,000 characters. Thirty-seven em dashes in one README is a fingerprint, not a style. You can't see invisible characters. That's the point. Run the cleaner and check the count.

**Voice: contractions, person, and staged shapes.** Your copy contracts words. You say "don't" and "can't". You say "you" and "we". You don't open by announcing the lesson, and you don't stage a reveal with a one-word question line. You don't list everything in threes. Our panel scores all of that. A draft with zero contractions and zero first or second person scores near zero on voice, whatever else it does right. If your draft never says "you", it reads like a manual. Manuals are where models hide.

**Trained classifiers learn the same signals at scale.** OpenAI's RoBERTa detector, from 2019, was trained on GPT-2 output. Newer ones use DeBERTa and RoBERTa-large on recent models. Desklib's DeBERTa-v3-large and SuperAnnotate's RoBERTa-large both score near 1.0 AUC on their own test sets. They are not magic. They learn the statistical shape of model text, and that shape shifts every time a new model ships. SlopTotal, an open-source project, runs 23 engines side by side and votes. It mixes classifiers, Binoculars, Fast-DetectGPT, GLTR, perplexity and burstiness tests, plus stock-phrase checks. On its own SlopBench set of 1,626 human texts and 1,626 AI texts, the ensemble scores 0.942 AUC. One engine alone is weaker than the vote. Don't trust one signal. The ensemble is the lesson.

**Watermarks are a different game.** Kirchenbauer's green-list watermark, from ICML 2023, biases token choice toward a secret "green" list. A detector with the key can spot it in as few as 25 words. Google's SynthID-Text shipped the same idea inside Gemini and ran it across nearly 20 million responses. V2 does not use watermarks. They need the model's key, and V2 never sees the model. V2 reads your text after the fact, so it sticks to the five signals above. That's a limit, and you should know it.

## 2. What actually makes your copy sound human

None of this is a trick. Each fix is a real writing choice, and each one maps to a signal above. Work through them in order. Specifics first, then rhythm, then voice.

**Put in real specifics.** A number, a name, a date, a file path. "37 em dashes" beats "too many em dashes". "DetectGPT scored 0.95 AUROC on GPT-NeoX-20B fake news" beats "Detectors work well". Our panel wants 4 or more concrete markers per 100 words. Most AI drafts land under 1. Specifics are the single biggest lever in the whole panel. They are also the hardest to fake, which is why they work. Don't hunt for clever words. Hunt for the number. You'll find it in your own notes, your own logs, your own screenshots.

**Vary your sentence lengths on purpose.** Break one long sentence in half. Let the next one run long. A three-word sentence is fine. A thirty-word sentence is fine. Ten sentences in a row at twelve words each is not. That evenness is what burstiness measures, and it's the cheapest fix in the book. You can fix it in one pass. Read your draft, find the even stretch, and break it. Your ear will tell you where.

**Write like you talk, within the brand's voice.** Use contractions. Say "you" when you mean the reader. Say "we" when you mean the team. Don't force it. A legal page can stay formal. But a README that never says "you" reads like a manual, and you already know where models hide. If you catch yourself writing "the user" five times, say "you" instead. It'll read better, and it'll score better. Both things are true, and you don't have to pick one.

**Cut the throat-clearing.** Delete the opener and read the sentence again. If it still works, the opener was dead weight. "Let me be clear", "It turns out", "At its core", "In today's landscape". All of them go. Start with the point. Your reader will thank you, and your score will show it.

**One idea per sentence.** If a sentence needs "and" twice, split it. If it needs "also", "still", or "basically" in the middle, split it. Adverbs like "really", "just", "simply", and "literally" are padding. Cut them and the sentence gets shorter and truer at the same time. Shorter is not dumber. Shorter is clearer, and your reader feels the difference.

**Say what the thing does, in its own nouns.** Say the verb and the object. "The checker reads your files and lists what fails." That sentence has no stock words in it. That's the test. If you can't say it that plainly, you don't know what the thing does yet. Go find out, then write it down. Your draft gets better the moment you do.

**Fix the typography by hand.** Em dash to comma. Curly quotes to straight quotes. Delete invisible characters. Don't trust your eyes here. They are invisible by definition. Run the cleaner and check the count. Do it before you publish, not after someone flags it.

**Never fake a specific to look human.** A made-up stat, a fake quote, a fake customer name: all of them read human to a detector and read dishonest to a person. V2-142 bans them for exactly this reason. A real specific beats an invented one. If you don't have the number, leave the slot empty. An empty slot is honest. A fake number is a lie that scores well, and you'll regret it when someone checks.

## 3. What V2 checks by machine, and what needs your eye

The checker, scripts/check.mjs, runs the mechanical half. It reads your text and flags what it finds. It never judges taste. Your eye does the rest.

Mechanical, in check.mjs now or in the patch file staging/humanize-check-patch.md:
- Hype words, V2-141. Made-up stats, V2-142. "Quietly trusted by", V2-151.
- Em dashes, V2-150. Trailing periods on short labels, V2-144. Arrows on every button, V2-108.
- Invisible characters, V2-156. Curly quotes and ellipsis characters, V2-157.
- Uniform sentence length, V2-158. Zero contractions and zero person, V2-159.
- Rule-of-three triads, V2-206. Staged reveals, V2-207. Hashtag walls and engagement bait in copy, V2-208.

Your eye, always:
- Is the specific real? A number with no source is V2-142, not a pass.
- Does the tone fit the brief? A formal register can justify zero contractions, but the reason has to be written down.
- Does it feel generic? A headline that fits any product fails V2-140 whatever the score says.
- Would a person say this out loud? Read the line aloud. If you stumble, rewrite it.

## 4. What detection cannot prove

Say this plainly, every time. No detector proves a text is AI-written. Paraphrasing breaks them. DIPPER, a paraphraser from NeurIPS 2023, cut DetectGPT's accuracy from 70.3 percent to 4.6 percent at a 1 percent false positive rate. RADAR trains against paraphrasing and does better, but the fight never ends. Watermarks can be stolen and spoofed for under 50 dollars, per Jovanovic and colleagues at ICML 2024. You should know these numbers before you trust any score.

Detectors also misfire on people. Liang and colleagues showed in 2023 that detectors flag over half of TOEFL essays as AI-written while passing native-speaker essays. The same low perplexity that marks model text also marks a careful non-native writer. That bias is the most serious finding in the field, and it is why V2 never calls a page "AI-written" on a score alone. V2 reports signals. A FAIL means a signal fired. It means you fix the signal, not accuse the writer.

Sadasivan and colleagues argue detection gets impossible as models get better. Chakraborty and colleagues answer that it stays possible when the two distributions still differ. Both papers are right about different cases. Short text is the hardest case of all. Under 25 words, our panel refuses to judge. So should you.

## 5. Additions to the HUMANIZE RULE

Append these lines to the rule in DECISIONS.md and the README draft:
1. Run detect.py on every repo draft before it ships. PASS is 70 or more with no check under 55. REVIEW means you fix the weakest check named in the output, then run it again.
2. A draft with zero contractions and zero first or second person is not a style. It is a voice failure. Rewrite it, or write down why the brief pins a formal register.
3. Count em dashes before you publish. More than 2 per 1,000 characters is a fingerprint, not punctuation.
4. Never add a fake number, name, or quote to raise the specificity score. A real specific beats an invented one, and V2-142 bans the invented kind.
5. A detector score is a signal, not a verdict. Never call copy "AI-written" on a score alone. Fix the signal that fired.

## Sources

- Mitchell et al., DetectGPT, ICML 2023, arxiv.org/abs/2301.11305.
- Bao et al., Fast-DetectGPT, ICLR 2024, arxiv.org/abs/2310.05130.
- Hans et al., Binoculars, ICML 2024, arxiv.org/abs/2401.12070.
- Gehrmann, Strobelt, Rush, GLTR, ACL 2019.
- Verma et al., Ghostbuster, NAACL 2024.
- Hu, Chen, Ho, RADAR, NeurIPS 2023, arxiv.org/abs/2307.03838.
- Kirchenbauer et al., A Watermark for Large Language Models, ICML 2023, arxiv.org/abs/2301.10226.
- Dathathri et al., SynthID-Text, Nature 2024.
- Sadasivan et al., Can AI-Generated Text Be Reliably Detected?, arxiv.org/abs/2303.11156.
- Chakraborty et al., On the Possibilities of AI-Generated Text Detection, ICML 2024.
- Krishna et al., Paraphrasing Evades Detectors, NeurIPS 2023 (DIPPER), arxiv.org/abs/2303.13408.
- Jovanovic, Staab, Vechev, Watermark Stealing, ICML 2024.
- Liang et al., GPT Detectors Are Biased Against Non-Native English Writers, Patterns 2023, arxiv.org/abs/2304.02819.
- SlopTotal, github.com/pablocaeg/sloptotal (23 engines, SlopBench AUC 0.942).
- Unslop research digest, github.com/mohamedabdallah-14/unslop, docs/research/05-ai-text-detection-and-evasion/A-academic.md.
- ig-human, ~/workspace/custom-skills/ig-human (detect.py five-check panel, humanize.py, slop.json with 154 entries).
