export type Project = {
  name: string;
  lang: string;
  description: string;
  href: string;
  span: string;
};

export const projects: Project[] = [
  {
    name: "terraria-companion",
    lang: "TypeScript",
    description: "非公式 Terraria 進行管理 PWA。装備・進行状況をまとめて管理。",
    href: "https://github.com/nezumi0627/terraria-companion",
    span: "wide",
  },
  {
    name: "RemoteDev",
    lang: "Swift",
    description: "iOS 26 Liquid Glass な OpenCode Go 向けチャットクライアント。",
    href: "https://github.com/nezumi0627/RemoteDev",
    span: "tall",
  },
  {
    name: "nezu-md",
    lang: "Markdown",
    description: "読みやすく AI フレンドリーな Markdown 設計標準。Cursor スキルとして配布。",
    href: "https://github.com/nezumi0627/nezu-md",
    span: "tall",
  },
  {
    name: "9router",
    lang: "JavaScript",
    description: "40+ プロバイダ経由で Claude/GPT/Gemini を無料接続。自動フォールバック・RTK削減。",
    href: "https://github.com/nezumi0627/9router",
    span: "wide",
  },
  {
    name: "linejs",
    lang: "TypeScript",
    description: "LINE SelfBot を構築するための JavaScript ライブラリ。",
    href: "https://github.com/nezumi0627/linejs",
    span: "",
  },
  {
    name: "iphone-photo-exporter",
    lang: "Python",
    description: "iPhone の写真・動画を USB/Wi-Fi で Windows へ日付別に書き出し。",
    href: "https://github.com/nezumi0627/iphone-photo-exporter",
    span: "",
  },
];

export const skills = [
  "TypeScript",
  "React",
  "Astro",
  "Swift",
  "Python",
  "PWA",
  "iOS",
  "AI Tools",
  "OSS",
];
