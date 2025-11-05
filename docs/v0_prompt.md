# V0 用プロンプト（そのまま貼り付け）

あなたは Next.js + TypeScript + Tailwind を出力するコードジェネレーターです。以下仕様の「1ページUI」と必要な小コンポーネントを生成してください。フォントは next/font/google を使用し、ダミーデータで即表示可能にします。

## 目的
- NPBの「セ/パ 打撃・投球リーダー＆順位表」を、トップバーのタブ＋横スライドで切替する1ページUIを作成
- 濃いダーク背景、黄色アクセント。角丸0、太字主体、数字は等幅風（tabular）で強調
- フォント: Noto Sans JP 900（見出し/本文）、Bebas Neue（数字/バッジ）

## 実装スタック/出力要件
- Next.js App Router + TypeScript + Tailwind（v4想定でもOK）。コンポーネントはすべて "use client"
- フォントは next/font/google: Noto_Sans_JP(900), Bebas_Neue を読み込み、クラスを付与
- 1ページで完結。内部で以下のコンポーネントを作成して分割
  - TopTabs, Slider, LeadersPanel, Top3Card, LeaderRow, MiniCard, StandingsPanel, MobilePreviewToggle
- 生成物は1つのページファイルにまとめても、同一フォルダ内の複数コンポーネントでも可（どちらでも動く形）
- ダミーデータをページ内に同梱（後で差し替え可能）
- 追加パッケージ不要（標準のReact/Next/Tailwindのみ）

## レイアウト/ナビゲーション
- 画面上部: stickyトップバーに6タブ（グリッドで並べ替え対応）
  1) セ打撃成績 2) セ投球成績 3) パ打撃成績 4) パ投球成績 5) セ順位表 6) パ順位表
- 本文: 横スライダー（6面）。タブクリックで translateX で移動
- スマホはスワイプ操作で前後に移動（touchstart/move/end, 閾値50px）
- 画面下: 「スマホ表示：ON/OFF」擬似プレビューボタン → body.classList に force-mobile を付与/除去（390px幅相当の固定プレビュー）

## 配色/タイポ/トークン
- 背景: #000〜#1a1a1a の斜めグラデ
- アクセント: #ffff44（アクティブタブ、バッジ、表ヘッダ、主要指標名）
- 文字: #fff、サブ: #bdbdbd、ボーダー: #333、カード枠: #555
- フォント: Noto Sans JP 900、Bebas Neue（数字/バッジ）
- 数字は font-variant-numeric: tabular-nums（Tailwindの任意プロパティでもOK）
- 角丸0、影はごく控えめ（ダークシャドウ）

## チーム色タグ（6px縦帯クラスをCSSで定義）
- team-H: #ffde00, team-G: #ff6600, team-DB: #0067c0, team-C: #d60718, team-D: #004ea2, team-S: #2bbb3f
- team-Bs: #b79e51, team-M: #222, team-F: #0077c8, team-E: #7a0019, team-L: #004098, team-Hs: #ffdb00

## パネル共通
- パネルは section.panel として6面
- タイトル左に太い黄色の縦線、サブテキストは小さめ灰色
- 余白はデスクトップ広め、モバイルは詰める

## パネル1〜4（リーダーUI）
- 上段: TOP3カード 3列（<=1200pxで2列、<=640pxで1列）
  - カードヘッダ: 「TOP3」バッジ（Bebas Neue）＋指標名（黄色）
  - 本体: 1位〜3位の行（順位バッジ、チーム色縦帯、選手名、数値）
- 下段: ミニカードグリッド（4列→2列→1列）
  - 各ミニ: 「1位」バッジ＋指標名＋（チーム色縦帯、選手名、数値）

## パネル5〜6（順位表）
- 横スクロール可能な幅広テーブル（最小幅 ~1900px）
- 先頭2列（順位・チーム名）はsticky列で固定
- ヘッダは黄色地に黒文字、本文は縞々背景
- 指標列の順序（左→右）:
  得点 / OPS / 打率 / 本塁打 / 出塁率 / 長打率 / IsoD / IsoP / BB％ / K％ / BB－K％ / 失点 / 防御率 / 完投 / BB％(投) / K％(投) / K－BB％(投)

## インタラクション/アクセシビリティ
- タブは button要素、aria-selected/aria-controlsを付与。左右矢印キーでパネル移動可
- スワイプ閾値: 50px でインデックス±1
- タブ切替でアクティブ状態が視覚的に（黄色）切替
- タップ領域は min-h 42px 以上、コントラスト高め（黄×黒）

## レスポンシブ
- TOP3カード: ≤1200px 2列、≤640px 1列
- ミニカード: ≤960px 2列、≤560px 1列
- ≤480px: 全体のフォント/パディング縮小、テーブルセルも小さく
- force-mobile 時は中央寄せの固定幅 ~390px プレビュー

## データ契約（型）
- リーダー:
  ```ts
  type LeaderRow = { rank: 1|2|3; name: string; team: string; teamName: string; value: string|number };
  type LeadersConfig = {
    top3Metrics: string[];
    miniMetrics: string[];
    leaders: Record<string, LeaderRow[]>;
  };
  ```
- 順位表:
  ```ts
  type StandingRow = {
    pos:number; name:string; abbr:string; w:number; l:number; pct:number;
    runs:number; ops:string; avg:string; hr:number; obp:string; slg:string;
    isod:string; isop:string; bb_rate_hit:string; k_rate_hit:string; bb_k_diff_hit:string;
    runs_allowed:number; era:string; cg:number; bb_rate_pitch:string; k_rate_pitch:string; k_bb_diff_pitch:string;
  };
  ```

## ダミーデータ（初期表示）
- 各リーダーパネルは3件のTOP3、ミニは1位のみ数件
- 各順位表は6行程度
- 画面初期化で以下を描画（内部関数でOK）:
  - renderLeaders('batter-leaders-cl', data.battersCL)
  - renderLeaders('pitcher-leaders-cl', data.pitchersCL)
  - renderLeaders('batter-leaders-pl', data.battersPL)
  - renderLeaders('pitcher-leaders-pl', data.pitchersPL)
  - renderStandings('standings-cl', data.standings.cl)
  - renderStandings('standings-pl', data.standings.pl)

## コンポーネント仕様（概要）
- TopTabs: タブ配列、active制御、クリック/キー操作（←→）対応
- Slider: 子要素を横並び、translateXで移動、スワイプ対応
- LeadersPanel: タイトル/サブ/設定とデータ、TOP3カード＋ミニカードグリッドをレンダ
- Top3Card/LeaderRow/MiniCard: 上記UIパターンに準拠
- StandingsPanel: sticky先頭2列、横長テーブル、縞々行背景
- MobilePreviewToggle: body に force-mobile を付与/除去

## スタイル要点（Tailwindで実装）
- 背景グラデ: 例 bg-[linear-gradient(135deg,#000,#1a1a1a)]
- アクセント: text-[#ffff44] / bg-[#ffff44] / border-[#ffff44]
- ボーダー/枠: border-[#333]/[#555]、shadow-[0_2px_10px_rgba(0,0,0,.4)] 程度
- 数字: Bebas Neueクラス＋[font-variant-numeric:tabular-nums]
- チーム縦帯: before擬似要素 or 左枠 6px 固定色（team-XX クラス適用）

## 検証（任意ログ）
- 初期化時に console.info で: パネル数6、各描画ターゲット存在OKのログを出力

## 完成条件
- ローカルでページを開くと、ダミーデータの6パネルがタブ/スワイプで切替可能
- 黄色アクセント、ダーク基調、角丸0、数字はBebas Neueの等幅風で強調
- スマホ表示トグルで force-mobile が効き、390px相当の狭幅プレビューに切替
- 順位表は横スクロール、先頭2列 sticky、ヘッダ黄色の黒文字

## 出力形式
- Next.js App Router向けのページ（例: page.tsx）とコンポーネント群のコードを提示
- 依存や設定が必要な場合は、冒頭に最小限の導入手順（フォントimport、グローバルCSSへの追記）を簡潔に記載
- コードはそのままプロジェクトに貼り付けて動く形にしてください

