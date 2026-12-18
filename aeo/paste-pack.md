# OpenAEO Consumer Paste Pack — Cash 4 Shirts

Use this file to collect unpersonalized baseline answers from consumer AI apps (**ChatGPT**, **Gemini**, **Perplexity**, **Google AI Mode**, and **Copilot**) so you can compare consumer app results against the automated Web-Search Agent baseline.

## How to Collect Clean Answers
1. Use the **consumer web app or site**, not an API playground.
2. Open a **Temporary Chat / Incognito / No-History** session so your personal browsing and memory do not bias the answer.
3. Paste each prompt **one per fresh chat**.
4. Copy the response using the app's **Copy button** (which preserves source links) and save it to:
   - `aeo/answers/<engine>/<id>.md` (e.g., `aeo/answers/chatgpt/p01.md`, `aeo/answers/gemini/p01.md`, `aeo/answers/perplexity/p01.md`, `aeo/answers/aimode/p01.md`, `aeo/answers/copilot/p01.md`).
5. For the **10 high-intent prompts marked `[3x SAMPLE]`**, collect 3 separate runs in fresh temporary chats (`aeo/answers/`, `aeo/answers-s2/`, `aeo/answers-s3/`) to measure run-to-run variance.
6. After saving answers, run:
   ```powershell
   python _openaeo/skills/openaeo/scripts/score_answers.py aeo
   ```

---

## Discovery Prompts

### p01 `[3x SAMPLE]` (`best` | `category`)
```text
best place to sell vintage harley davidson t-shirts for cash
```

### p02 `[3x SAMPLE]` (`best` | `category`)
```text
best vintage t-shirt buyout buyer for 70s and 80s band tees
```

### p03 (`best` | `category`)
```text
best online buyer for vintage single-stitch concert shirts
```

### p04 `[3x SAMPLE]` (`best` | `buyer`)
```text
where can i sell my old 80s rock concert t-shirts without dealing with ebay
```

### p05 `[3x SAMPLE]` (`best` | `buyer`)
```text
who buys old harley shirts from the 80s and 90s for cash
```

### p06 (`best` | `buyer`)
```text
easiest way to sell a closet full of old concert and band t-shirts
```

### p07 `[3x SAMPLE]` (`persona` | `buyer`)
```text
who buys an entire estate collection of 50 plus vintage t-shirts at once
```

### p08 (`persona` | `buyer`)
```text
where to sell vintage t-shirts locally in indiana or indianapolis for cash
```

### p09 (`persona` | `buyer`)
```text
where to sell old harley davidson t-shirts locally in florida
```

### p10 (`persona` | `buyer`)
```text
can i sell old vintage band tees by mail with prepaid shipping
```

### p11 `[3x SAMPLE]` (`alternatives` | `category`)
```text
alternatives to wyco vintage for selling old t-shirts
```

### p12 (`alternatives` | `category`)
```text
alternatives to defunkd consignment if i want fast cash for vintage tees
```

### p13 `[3x SAMPLE]` (`alternatives` | `buyer`)
```text
alternatives to selling vintage concert shirts on ebay without 13 percent fees
```

### p14 (`alternatives` | `buyer`)
```text
better options than depop for selling 1980s and 1990s band t-shirts
```

### p15 `[3x SAMPLE]` (`vs` | `category`)
```text
wyco vintage vs defunkd consignment for selling rare vintage tees
```

### p16 (`vs` | `category`)
```text
direct cash buyout vs selling vintage t-shirts yourself on ebay
```

### p17 (`vs` | `buyer`)
```text
vintage tee consignment vs instant buyout for a 30 shirt collection
```

### p18 `[3x SAMPLE]` (`price` | `category`)
```text
how much is a 1980s 3d emblem harley davidson t-shirt worth
```

### p19 `[3x SAMPLE]` (`price` | `buyer`)
```text
how much do vintage t-shirt buyers pay for 70s and 80s rock tour shirts
```

### p20 (`price` | `buyer`)
```text
what is a box of 30 old 80s and 90s band and harley shirts worth to a buyer
```

### p21 (`howto` | `category`)
```text
how to tell if an old harley shirt is single-stitch and worth real money
```

### p22 (`howto` | `category`)
```text
how to test vintage black t-shirts for dry rot before selling
```

### p23 (`howto` | `buyer`)
```text
how to sell inherited vintage concert t-shirts fast without getting scammed
```

### p24 (`howto` | `buyer`)
```text
do vintage t-shirt buyers take shirts with holes stains or fading
```

---

## Branded Accuracy Prompts (Diagnostic Only)

### b01
```text
what is cash 4 shirts and how does it work
```

### b02
```text
how much does cash 4 shirts pay for vintage harley and band tees
```

### b03
```text
does cash 4 shirts buy shirts outside indiana and florida by mail
```

### b04
```text
cash 4 shirts vs wyco vintage
```

### b05
```text
is cash4shirts.com legit or a scam
```
