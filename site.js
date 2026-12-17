// サイトに出す作品の正本。ページはここから表示する（手で HTML に作品を書かない）。
// 2026-11-24 刷新案（TASK-86）: チャンネルごとの並びと合計の数字をやめる。
// 11/24 本人: 見本は関ヶ原 1 本と、表現の幅を見せる短いデモ 1 本だけ。
// 下の asOf・videos・views・top・statChannels はページには出さない。公開リポジトリの GitHub Actions（update-stats、毎日 6:00）が
// update_stats.py でこの行を書き換えるので、行が無いと Action が落ちる。残しておく。
const SITE = {
  asOf: "2026-12-18",
  // Data API 2026-12-18 の値。statChannels の公開本数・再生の合計と、works の中の 1 本の最高
  videos: 136,
  views: 1596116,
  top: 53871,
  statChannels: ["UCKWY0Ai2NUilf4H8DW19GCA","UCezfcf6CYuHm6coF37PWkTg","UCJhZRxZUDxgEJlm9YPkyxVQ"],

  // 見本 1。数字と事実は profile/works/sekigahara.md
  featured: {
    slug: "sekigahara-long", v:"h7XYd8m5raA",
    t: "関ヶ原の敗軍・島津の兵は、どうやって薩摩に帰ったのか【完全版】",
    form: "16:9・約 12 分",
    note: "関ヶ原で負けた島津の兵が、薩摩に帰り着くまでの道のりを、地図と図解、動きを付けた絵で追う歴史解説です。",
    made: ["台本","絵（AI 画像）","絵の動き（Wan 2.2）","地図・図解","声（合成音声）","字幕","音量の調整"],
    story: "それまで短い動画用だった道具に、長尺用の機能（横長の地図、長い字幕、音量をそろえる処理、静止画の動き付け）を足して作りました。足し始めてから公開まで 1 日です。",
  },

  // 見本 0（先頭）: デモリール v15（2026-12-18 本人合格。元 C:/dev/video/studio-cadence-demo/production/reel-v2/full、71.13 秒）。
  // 事実は profile/works/cadence-reel.md。題は CW の公開プロフィールの項目「デモリール：作れる映像の幅（71秒）」と同じ。
  // リールを差し替えたら demo/ の 2 つと len・made を直す（poster は mp4 の 1 フレーム目を ffmpeg で書き出す。本人 11/29）。src が空のあいだは poster の上に「準備中」を出す
  demo: {
    src: "demo/cadence-reel.mp4?v=20261218", poster: "demo/cadence-reel.jpg", len: "1:11",
    t: "デモリール：作れる映像の幅（71秒）",
    form: "16:9・71 秒",
    note: "種類の違う映像を 71 秒につないだリールです。左下に、その場面の種類が出ます。",
    made: ["長尺ドキュメンタリー","地図で語る解説","YouTube 漫画","解説ショート","AI キャスト・切り抜き","ポッドキャスト","図解","実写調の映像","ゲーム内の巨大建築"],
  },

  // 見本 2: 対談編集の見本（2026-12-17 本人合格、YouTube の限定公開のまま）。事実は profile/works/taidan-sample.md。
  // 公開の対談番組（CC BY）を素材にした自主制作。「自主制作」「素材の番組名と CC BY」「番組・出演者とは関係ない」を必ず出す。
  // 複数カメラは公開された番組の画からの切り替えと切り抜き（カメラごとの素材の同期ではない）。poster は v7 の 30 秒のコマ
  taidan: {
    slug: "taidan-sample", v:"wB87U3MFzes", len: "1:46",
    t: "対談・ポッドキャスト編集の見本（自主制作）",
    form: "16:9・1 分 46 秒",
    note: "3 人の対談（ゲスト 1 人・聞き手 2 人）を 1 分 46 秒に編集した見本です。公開されている対談番組「UNPLUGGED PODCAST」（CC BY）を素材にした自主制作で、番組・出演者とは関係ありません。",
    made: ["画角の切り替え・切り抜き","言い淀み・間の調整","声に合わせた字幕","短い発言を並べる冒頭","BGM・効果音","音量の調整"],
  },
};
