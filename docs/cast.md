# 心臓島の殺人　人物画の基準と素材台帳

玉麻呂・透子・さゆ子・憑子の4枚を、顔立ち、髪の光、線と色の基準とする。とくにさゆ子の細い目元と憑子の丸い頬を描き分ける。玉麻呂は目の間の前髪、憑子は顎のほくろを残す。

一人ずつ背景透過。基本立ち絵は正面で手を下ろし、視線を少し外す。髪には短い白線、肌と服には二段階の陰影を置く。日傘、缶、鉛筆などは場面ごとに描き足す。時計、金魚、杖、負傷した側を守るため、画像を左右反転しない。

## 使い分け

ゲーム版1.2の[背景と表情の一覧](art.md)には、基本画に重ねる表情と、表示する段落を設定する手順を記載した。

主要17人の基本画と、修・ユマの差分の計19点。番号は [素材台帳](assets.csv) の人物IDと共通。画像は透過WebP。表情や動作を追加するときは、同じ人物の画像を参照して、顔と服装を保つ。

[表示指定](../art/cast.js) で会話の範囲を原作の段落番号で管理する。冒頭の6段落は人物を出さず、図版、機械の応答、手紙、移動中の全景に会話用の人物を重ねない。探索では話題を選ぶときと会話中に表示する。

幸成は枕もとの横長構図。幸人とさゆ子の母の2枚は写真を制作するときの顔の資料。事件当日の目撃像や証拠写真とは区別し、ゲームに同梱しない。第15章の写真には煙草と右手薬指の爪の赤い石が必要。聞き手は二人目だけに使う。修の左腕をつるのは第37章の病室、ユマの鼻の赤みは第11章の窓辺に限る。

## 一覧

|素材ID|人物|用途|画像|
|---|---|---|---|
|C01|玉麻呂|基本立ち絵|[tamamaro.webp](../art/cast/tamamaro.webp)|
|C02|内藤透子|基本立ち絵|[toko.webp](../art/cast/toko.webp)|
|C04|桐島さゆ子|基本立ち絵|[sayuko.webp](../art/cast/sayuko.webp)|
|C03|憑子|基本立ち絵|[tsukuko.webp](../art/cast/tsukuko.webp)|
|C05|桐島幸成|寝台|[yukinari.webp](../art/cast/yukinari.webp)|
|C07|春彦先生|基本立ち絵|[haruhiko.webp](../art/cast/haruhiko.webp)|
|C06|藤原修|基本立ち絵|[osamu.webp](../art/cast/osamu.webp)|
|C11|ユマ|基本立ち絵|[yuma.webp](../art/cast/yuma.webp)|
|C08|マリー|基本立ち絵|[marie.webp](../art/cast/marie.webp)|
|C09|ケンゴ・スエマツ|基本立ち絵|[suematsu.webp](../art/cast/suematsu.webp)|
|C10|鬼頭|杖をついた立ち絵|[kito.webp](../art/cast/kito.webp)|
|C16|船長|基本立ち絵|[captain.webp](../art/cast/captain.webp)|
|C12|有馬航|基本立ち絵|[wataru.webp](../art/cast/wataru.webp)|
|C13|桐島幸人|写真用の肖像|[yukihito.webp](portraits/yukihito.webp)|
|C14|さゆ子の母|写真用の肖像|[mother.webp](portraits/mother.webp)|
|C15|ミシンのおじさん|基本立ち絵|[tailor.webp](../art/cast/tailor.webp)|
|C19|眼鏡の聞き手|基本立ち絵|[listener.webp](../art/cast/listener.webp)|
|C06|藤原修|第37章・病室|[osamu_hospital.webp](../art/cast/osamu_hospital.webp)|
|C11|ユマ|第11章・窓辺|[yuma_window.webp](../art/cast/yuma_window.webp)|

## 再作画用プロンプト

同じ人物の画像と組み合わせて使う。左右は本人を基準とし、画面を基準にするときだけ「画面」と記す。

### C01　玉麻呂　／　基本立ち絵

<img src="../art/cast/tamamaro.webp" height="360" alt="玉麻呂　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Tamamaro, a small Japanese schoolboy with round cheeks, large round dark brown eyes, a small chin and a tiny mouth. His fluffy black hair curls out by his ears and two long bangs curl inward between his eyes. He glances up to the left. A loose ivory short-sleeved button-up with a little vermilion goldfish on his left breast pocket, slate-blue trousers, ivory canvas shoes and a brown leather watch on his left wrist. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。頬の丸い小学生の男の子。大きな焦げ茶の目、小さな顎とごく小さな口。耳元で外に跳ねる柔らかな黒髪。両目の間に二房の前髪が丸く返る。視線は少し左上へ。ゆったりした生成りの半袖シャツの左胸に小さな朱色の金魚。青灰の長ズボン、生成りの帆布靴、左手首に茶革の腕時計。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C02　内藤透子　／　基本立ち絵

<img src="../art/cast/toko.webp" height="360" alt="内藤透子　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Toko Naito, a lean athletic young Japanese woman with a slim neck, tapered chin and long almond eyes with pale grey irises. Short jet-black hair flares in sharp, irregular tufts at both temples. Diagonal bangs taper between her eyes. Her gaze shifts slightly right. Open brick-red short-sleeved overshirt over an ivory T-shirt tucked into navy trousers, black belt, cream sneakers and a wide black sports watch on her left wrist. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。すらりとした筋肉質の若い女性。細い首、すっきりした顎。横長の目に淡い灰色の虹彩。短い黒髪はこめかみから両側へ鋭く跳ね、長い前髪が目の間へ斜めに落ちる。視線は少し右へ。生成りのＴシャツを濃紺のズボンに入れ、赤茶の半袖シャツを開けて羽織る。黒いベルト、クリーム色の運動靴。左手首に幅広の黒いスポーツウォッチ。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C04　桐島さゆ子　／　基本立ち絵

<img src="../art/cast/sayuko.webp" height="360" alt="桐島さゆ子　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Sayuko Kirishima, a young Japanese woman with a slim oval face, fine gently arched brows and long dark almond eyes. Her relaxed eyelids and small closed mouth give her a quiet, attentive expression. She glances slightly to one side. Lustrous black hair flows to her waist, with loose locks in front of her shoulders and airy parted bangs. Ivory short-sleeved blouse with a small open collar, flared sea-glass green calf-length skirt, tan leather sandals and a slim watch on her left wrist. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。細い卵形の顔。細く弧を描く眉、切れ長の黒い目。まぶたの力を抜き、少し横へ目をやる。小さな口を静かに結ぶ。腰まで届くつやのある黒髪を背に流し、肩の前に細い房を垂らす。前髪は薄く分ける。小さな開襟の生成りの半袖ブラウス、ふくらはぎ丈の海緑色のフレアスカート。薄茶の革サンダル。左手首に細い腕時計。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C03　憑子　／　基本立ち絵

<img src="../art/cast/tsukuko.webp" height="360" alt="憑子　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Tsukuko, Tamamaro’s older sister, with round cheeks like her little brother’s and clever dark brown eyes. One tiny beauty mark on her chin to her own left. She glances sideways, one lip corner raised ever so slightly. Shoulder-length chestnut hair with feathery outward tips. One curved lock over her forehead echoes her brother’s fringe. Honey-yellow short-sleeved blouse, charcoal pleated skirt just below the knees, white ankle socks and low white lace-up sneakers. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。玉麻呂の姉。弟に似た丸い頬。利発そうな焦げ茶の目。顎の、本人の左寄りに小さなほくろが一つ。横に目をやり、口角を片方だけわずかに上げる。栗色の髪は肩に触れる長さで、毛先が軽く外へ跳ねる。前髪の一房だけ弟と似たカーブを描く。蜂蜜色の半袖ブラウス、膝下丈の炭色のプリーツスカート、白い短い靴下と白い紐のスニーカー。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C05　桐島幸成　／　寝台

<img src="../art/cast/yukinari.webp" height="360" alt="桐島幸成　寝台">

```text
Yukinari Kirishima, Sayuko’s twin brother. Front view at pillow height of a young man reclining against a white pillow. A narrow face, slightly hollow cheeks, short tousled black hair with a loose lock over his forehead, very long dark lashes. He looks toward the viewer’s right, lifting just his own left mouth corner. Pale blue pajamas and a light blanket. Landscape composition including his head, pillow, shoulders and chest. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 3:2 --p
```

さゆ子の双子の弟。枕と同じ高さから、白い枕に頭を預けた青年を正面に捉える。顔は細長く、頬はややこけている。短い黒髪の一房だけ額に落ちる。長い黒い睫毛の下で目が画面右へ動き、本人の左の口角だけが上がる。淡い水色の寝間着と毛布。頭、枕、肩、胸元を横長の画面に収める。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C07　春彦先生　／　基本立ち絵

<img src="../art/cast/haruhiko.webp" height="360" alt="春彦先生　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Haruhiko, a tall slim middle-aged Japanese physician with a high forehead and long lashes. Side-parted black hair greying at the temples and fine round wire-rimmed glasses. A deadpan mouth with a hint of humor at the outer corners of his eyes. Long pale fingers. White shirt with sleeves rolled twice, charcoal slacks, dark brown belt and brown leather oxfords. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。長身で痩せた中年医師。広い額、長い睫毛。横分けの黒髪はこめかみに白いものが混じる。細い金属縁の丸眼鏡。口は真一文字で、冗談を言うときも目尻だけが緩む。指は白く長い。袖を二度まくった白シャツ、炭色のスラックス、こげ茶のベルトと茶の革靴。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C06　藤原修　／　基本立ち絵

<img src="../art/cast/osamu.webp" height="360" alt="藤原修　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Osamu Fujiwara, a muscular young Japanese man with a thick neck, broad shoulders, large hands and sturdy forearms. Very short blue-black hair and heavy brows. He glances sideways with a wide, toothy grin. Natural canvas short-sleeved work shirt with two chest pockets, pine-green work trousers, brown belt and rubber-soled deck shoes. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。首が太く肩幅が広い青年。大きな手とたくましい前腕。密な青黒い短髪、太い眉。ちらっと横を見て、大きな口から白い歯をのぞかせる。胸にポケットが二つある生成りの半袖作業シャツ、深緑の作業ズボン、茶のベルト、ゴム底のデッキシューズ。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C11　ユマ　／　基本立ち絵

<img src="../art/cast/yuma.webp" height="360" alt="ユマ　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Yuma, an adult woman with a long face, high cheekbones, sharp dark eyes and a slightly lifted chin. Deep auburn hair gathered in a small low bun at the nape. A muted jade-green work blouse with sleeves rolled up to the elbows, strong forearms, rust-brown trousers, slim brown belt and well-worn lace-up shoes. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。頬骨の高い面長の女性。黒い目は鋭く、顎がほんの少し上がっている。濃い赤褐色の髪を襟足で小さく結ぶ。袖を肘までまくったくすんだ翡翠色の作業ブラウス。しっかりした前腕。錆茶のズボンと細い茶のベルト、履き込んだ紐靴。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C08　マリー　／　基本立ち絵

<img src="../art/cast/marie.webp" height="360" alt="マリー　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Marie, a stout older cook with a broad warm face, strong brows, smile lines fanning from her eyes and one eyebrow slightly raised. Rich chestnut hair gathered low and powerful forearms. Pale blue work dress, spotless white bib apron with two deep pockets and black kitchen shoes. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。ふっくらとした年配の料理人。横に広い顔、濃い眉、目尻から広がる笑い皺。片眉を少し上げている。濃い栗色の髪を低くまとめ、前腕は太く力強い。淡い水色の仕事着に、深いポケットが二つある白い胸当てエプロン。黒い厨房靴。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C09　ケンゴ・スエマツ　／　基本立ち絵

<img src="../art/cast/suematsu.webp" height="360" alt="ケンゴ・スエマツ　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Kengo Suematsu, a wiry elderly groundskeeper with short bristling silver hair, sun-weathered skin and two massive dark eyebrows nearly meeting above his nose. A faintly mischievous smile and deeply lined hands. Olive-green work shirt with rolled sleeves, ochre trousers and muddy dark green knee-high rubber boots. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。筋張った年配の管理人。短く立つ銀髪、日に焼けた肌、鼻の上でつながりかけた太い眉。口元にほんの少しいたずらっぽい笑み。手には深い皺。袖をまくったオリーブ色の仕事着、黄土色のズボン、泥のついた濃緑の長靴。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C10　鬼頭　／　杖をついた立ち絵

<img src="../art/cast/kito.webp" height="360" alt="鬼頭　杖をついた立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Mr Kito, an elderly Japanese man with a square gaunt face, high forehead, short iron-grey hair at the sides, deep-set eyes and a slightly crooked mouth. Tobacco-brown jacket with a red towel showing at the pocket, grey shirt, dark trousers and stout shoes. He rests on a thick wooden cane in his own right hand, weight over his right leg, left leg slightly forward and left arm hanging loosely. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。頬がこけた四角い顔の老人。広い額、両脇に残る短い鉄灰色の髪、奥まった目、少し曲がった口。煙草色の上着のポケットに赤い手拭い。灰色のシャツと濃いズボン、頑丈な靴。本人の右手で太い木の杖をつき、右脚に重心を置く。左脚を少し前へ。左手は体の横に下ろす。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C16　船長　／　基本立ち絵

<img src="../art/cast/captain.webp" height="360" alt="船長　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. An older Japanese ferry captain with a barrel chest, sun-tanned skin and close-cropped grey hair. Deep crow’s feet, a ruddy angular nose and a smile that begins around his eyes. White short-sleeved uniform shirt with two pockets and navy epaulettes, navy trousers, wide black belt and dark boat shoes. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。胸板が厚く潮風に焼けた年配の船長。短く刈った灰色の髪。目尻に深い皺、角張った赤い鼻。目元から笑い始める。胸にポケットが二つ、両肩に紺の肩章のついた白い半袖シャツ。紺のズボン、幅広の黒ベルト、濃色の船靴。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C12　有馬航　／　基本立ち絵

<img src="../art/cast/wataru.webp" height="360" alt="有馬航　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Wataru Arima, a lean young carpenter with a tan, short spiky black hair flattened at the temples and a lopsided competitive smile. Faded red-orange short-sleeved work shirt, charcoal trousers and scuffed work boots. A closed canvas tool pouch sits on his own left hip. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。引き締まった若い大工。日焼けした顔、こめかみが寝た短い黒髪。片方の口角を上げた負けず嫌いの笑顔。褪せた赤橙の半袖作業シャツ、炭色のズボン、傷のついた作業靴。本人の左腰に蓋を閉じた帆布の道具袋。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C13　桐島幸人　／　写真用の肖像

<img src="portraits/yukihito.webp" height="360" alt="桐島幸人　写真用の肖像">

```text
An upper-body portrait for an old family photograph of Yukihito Kirishima, a middle-aged Japanese patriarch seated in three-quarter view. Long angular face, high nose, tired eyes and thinning steel-grey hair combed back. Lips pressed level, eyes turned to the right. High-collared light grey shirt and a roomy navy jacket. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 4:5 --p
```

以前の家族写真のための上半身。壮年の当主を椅子に座らせて斜め前から捉える。骨ばった長い顔、高い鼻、疲れた目。薄くなった鉄灰色の髪を後ろへ流す。口は水平に結び、視線だけ画面右へ。襟の高い薄灰色のシャツ、ゆとりのある濃紺の上着。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C14　さゆ子の母　／　写真用の肖像

<img src="portraits/mother.webp" height="360" alt="さゆ子の母　写真用の肖像">

```text
A waist-up portrait for an old family photograph. Sayuko’s mother has her daughter’s slim oval face, almond eyes and long black hair, with a slightly heavier jaw and faint lines around her eyes and mouth. She glances aside with a quiet smile. White blouse with small gold-edged buttons. Hands below the frame. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 4:5 --p
```

家族写真のための上半身。さゆ子と見間違うほど似た細い卵形の顔、切れ長の目、長い黒髪。顎には少し厚みがあり、目尻と口元には浅い笑い皺。目を横にやり、ふっと微笑む。金糸で縁取った小さなボタンのついた白いブラウス。手は画面の下に置く。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C15　ミシンのおじさん　／　基本立ち絵

<img src="../art/cast/tailor.webp" height="360" alt="ミシンのおじさん　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. A thin middle-aged tailor with a tapered chin, a crease between the eyebrows and short wavy hair receding at the temples. Fine dry fingertips. His gaze turns sideways as he listens. Sand-colored shirt with narrowly folded cuffs, pressed brown trousers and well-worn leather shoes. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。細い顎、眉間の縦皺、両側の生え際が少し上がった癖毛の中年の仕立屋。乾いた細い指先。相手の声を拾うように目を横へやる。袖口を細く折った砂色のシャツ、折り目のある茶のズボン、履き込んだ革靴。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C19　眼鏡の聞き手　／　基本立ち絵

<img src="../art/cast/listener.webp" height="360" alt="眼鏡の聞き手　基本立ち絵">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. A middle-aged interviewer with a broad forehead, round chin and straight center-parted black hair. Narrow rectangular glasses. Slightly rounded shoulders and a patient look as a child finds the words. Blue-grey short-sleeved shirt with a single breast pocket, navy trousers, black belt and leather shoes. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。広い額、丸い顎、中央できっちり分けた直毛の中年男性。細い長方形の眼鏡。背中を少し丸め、子どもが言葉を選ぶのを待つ。胸ポケットのある青灰色の半袖シャツ。紺のズボンに黒いベルトと革靴。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C06　藤原修　／　第37章・病室

<img src="../art/cast/osamu_hospital.webp" height="360" alt="藤原修　第37章・病室">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Keep Osamu Fujiwara’s face, short hair and muscular build. Pale blue short-sleeved hospital pajamas with matching trousers and navy slippers. A white sling supports his left forearm across his abdomen with his elbow on the viewer’s right and the strap over his right shoulder. His right arm hangs loosely. Tired eyebrows and a faint closed-mouth smile. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。基本画の顔、短髪、筋肉質の体格を保つ。薄青い半袖の病衣と同色のズボン、紺のスリッパ。本人の左前腕を白い三角巾で腹の前につる。肘は画面右、紐は右肩へ。右腕は自然に下ろす。眉尻を下げて口を閉じ、少しだけ笑う。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。

### C11　ユマ　／　第11章・窓辺

<img src="../art/cast/yuma_window.webp" height="360" alt="ユマ　第11章・窓辺">

```text
Full-length front view, shoulders relaxed, feet slightly apart, entire figure from hair to shoe soles. Empty hands at the sides. Preserve Yuma’s build, hair and clothing from her base sprite. A slight swelling and a little pink color across the bridge of her nose. Her eyes are moist at the outer corners. She presses her lips together and glances slightly down. One isolated figure on a transparent background. Hand-drawn Japanese mystery visual novel sprite, fine tapered black outlines, a broken band of short white strokes following the hair, restrained facial acting, clean two-tone cel shading. --ar 2:3 --p
```

正面向きの全身。肩の力を抜き、両足を軽く開く。髪の先から靴底まで収める。手ぶらで両腕を横に下ろす。基本画のユマの体格、髪形、服装を保つ。鼻筋にわずかな腫れと赤みを加える。目尻が少し潤んでいる。口をきゅっと結び、視線を少し下げる。人物は一人。背景透過。日本の手描き推理ADVの人物画。細く抜ける黒の輪郭線。髪の丸みに沿って短い白線を並べる。細やかな表情と明瞭な二段階のセル塗り。
