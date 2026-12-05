# Website illustration set

All illustrations match the warm Japanese anime textbook style of `kore-sore-are.png` and `kono-sono-ano.png`. The coral-shirt tourist is the speaker and the green-apron clerk is the listener. Japanese/Romaji teaching text belongs in HTML, not the artwork.

- `travel-hero.webp`: welcoming tourist/store-clerk scene.
- `store-clerk.webp`: conversation-game character and counter background.
- `vocabulary-objects.webp`: four columns/four rows, left to right: bento, receipt, cloth tote, plastic bag; chopsticks, onigiri, water, card; spoon, fork, straw, tumbler; tea, coffee, bread, sandwich.
- `vocabulary-concepts.webp`: five columns/two rows: warming food, payment, declining a bag, accepting a bag, requesting; acknowledging, checkout, points, phone/app, one item.

`wordPicture()` in lessons.js selects the illustrated cell using CSS background sizing and positioning. The receipt position is slightly inset to avoid the adjacent lunch box edge. All vocabulary illustration types have explicit mappings. Distinct meanings use specific scenes rather than reusing generic objects or gestures. Each picture has an accessible label. Interface icons remain separate from learning illustrations.

The WebP assets are lossless encodings of generated PNG artwork, preserving the original pixels. The original generated outputs are retained outside the checkout in /workspace/generated_images.

## Specific vocabulary corrections

These three square sheets each have two columns and two rows. `specificArt` in lessons.js takes precedence over the original grids. All four positions are selected at 0% or 100%, with background size 200% × 200%.

- `vocabulary-commerce.webp`: top-left adding wrapped chopsticks into a shopping bag; top-right clerk giving change to the buyer; bottom-left a paid bag with money and price; bottom-right a free bag with a zero/gift indication.
- `vocabulary-people.webp`: top-left physical loyalty stamp card; top-right age/birthday; bottom-left examining identification to verify; bottom-right adults. The birthday example is illustrative and does not establish a legal age threshold.
- `vocabulary-food.webp`: top-left fully visible bento with safe space around its edges; top-right leaving the store with takeaway; bottom-left seated eating inside; bottom-right one onigiri with a numeral 1.

The bento override applies to both the standalone sentence-building lesson and vocabulary cards, as well as the game counter. Existing audio IDs and Romaji remain unchanged.

## Payment methods

`vocabulary-payment-methods.webp` has three equal columns in one row: blue chip credit card, phone digital-wallet/contactless payment, and a transit IC card tapping at a station gate. The specific mappings for IDs 81, 82, and 83 use grid metadata (3 columns, 1 row); all existing two-by-two mappings retain their defaults. Electronic money may also be stored on cards: the phone scene is an illustrative example. Existing audio and Romaji are unchanged.

## Cash, total and currency

`vocabulary-money.webp` has three equal columns: physical banknotes/coins for 現金 (genkin), adding item prices at checkout for 合計 (goukei), and the ¥ symbol/Japanese coin for 円 (en). Specific mappings for IDs 77–79 use three columns and one row. All existing audio IDs, Thai readings and Romaji remain unchanged.

## Requests and questions in context
`vocabulary-requests.webp` is a 3-column, 2-row sheet. Top row: requesting bento by name, pointing to a bottle near the customer, choosing one particular bento. Bottom row: clerk asking about a bag, clerk offering to warm bento while pointing at the microwave, customer requesting a bag from the clerk. Preserve the portrait 2:3 cell aspect ratio, and keep captions in HTML.

`vocabulary-requests-square.webp` supersedes the portrait sheet in the UI. It keeps the same six scenes in a landscape 3:2 atlas with square cells. Lesson and vocabulary illustrations share a 200px square maximum (190px on mobile). Preserve the older sheet and generated originals.

## Accepting and declining offers
`vocabulary-responses.webp` is a 3x2 atlas of square scenes: top row accepting warming, gently declining warming, politely declining warming; bottom row accepting a store bag, declining while showing a reusable tote, declining with a backpack already ready. Captions explain response context; all audio uses ja-JP-NanamiNeural. Use the same reusable tote artwork for generic 袋 (fukuro) in grammar and vocabulary, and the distinct store plastic bag for レジ袋 (rejibukuro). The tote is only an example of generic bags.

## Cold versus beverages versus water
`vocabulary-drink-meanings.webp` contains two square panels: an iced drink with condensation, cold symbols and a fingertip touching the glass for 冷たい (tsumetai); a group of juice, milk, tea and soda for 飲み物 (nomimono). 水 (mizu) retains its separate plain-water bottle. IDs 90 and 92 use distinct mappings and preserve their original audio.

## Level 2: choosing which bento to warm
`vocabulary-warming-level-two.webp` has four square cells (2x2): change of mind (no warming to warming), two bentos with only red warmed, three bentos with only blue warmed, and three bentos with only blue excluded while red/yellow are warmed. Orange heat symbols mean warming; red crosses mean no warming. The final scene sheet has exactly two and three boxes in the respective scenes; do not add duplicates in the clerk hands or microwave. All four use the original 200px square maximum, 190px mobile.

`vocabulary-warming-decline-fixed.webp` is the standalone square replacement for the warm-decline-gentle scene, used for both the gentle refusal in Level 1 and 温めなくて大丈夫です (Atatamenakute daijoubu desu) in Level 2. It corrects the raised palm, fingers, wrist and arm attachment. Use a single-cell mapping with 0% 0% position and 100% 100% size.

## Correct Level 2 vocabulary meanings
`vocabulary-level-two-basics-corrected.webp` uses a 2x2 grid with broad cream margins and no panel borders: customer requests warming (top left), exactly two plain bento boxes (top right), exactly three plain bento boxes (bottom left), customer requests no warming (bottom right). Use these for Atatamete kudasai, futatsu, mittsu and Atatamenaide kudasai; keep the separate selection scenes for warming-choice exercises.

`vocabulary-customer-request-warming.webp` replaces ask-to-warm with a standalone square: customer points directly at the microwave door while asking to warm the bento. The Level 2 change-of-mind lesson uses separate scene rows: warm-decline-gentle alongside the initial refusal, then change-warming alongside the later warming request.

`vocabulary-remaining-two.webp` illustrates 他の二つ (hoka no futatsu): the remaining red/yellow pair is highlighted and grouped, while the selected blue box is separated. Use it for the hoka no explanation and the remaining-two warming request. It teaches the reference group, not another no-warming instruction.

## Restaurant lesson
`restaurant-scenes.webp`: three equal columns depicting arrival for two people, ordering ramen from a picture menu, and requesting the bill. Original anime textbook artwork generated for this lesson; labels and all Japanese/Romaji text are in HTML. `restaurant.css` displays one complete panel per scene.

## Cafe lesson
`cafe-scenes.webp`: 3 columns × 2 rows, menu drinks (coffee/latte/cappuccino, matcha latte/mocha/tea), increasing cup sizes, hot versus iced coffee, adding whipped cream, normal versus reduced ice, cafe ordering. All teaching labels are in HTML.

## Counting diagrams
`counting-1.svg` through `counting-10.svg`: original warm cream/coral cake diagrams, one cake per group element, laid out left to right in rows of five. Quantities exactly match each lesson card. Teaching text remains in HTML.

## Meat and ingredients
`ingredients.webp`: 3 columns × 2 rows: beef, pork, chicken; fish, shrimp, eggs. Original warm anime textbook food illustrations with animal-origin pictograms; all Japanese and Romaji captions remain in HTML.

## Convenience-store food
`konbini-food.webp`: 3 columns × 2 rows, nikuman (minced pork), pizaman (tomato/cheese), anman (red bean); karaage tray, oden with daikon/egg/fishcake/konjac, wrapped sandwich. Original warm anime textbook artwork. Each complete panel has aspect ratio 2:3. Teaching labels remain in HTML.
