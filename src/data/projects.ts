export type Project = {
  name: string;
  type: string;
  lang: string;
  description: string;
  href?: string;
  private?: boolean;
};

export const projects: Project[] = [
  {
    name: "Wagent",
    type: "Bridge",
    lang: "Python",
    description: "Web版 ChatGPT を API のように扱うブリッジサーバー。",
    href: "https://github.com/nezumi0627/Wagent",
  },
  {
    name: "dler-kun",
    type: "Tool",
    lang: "Python",
    description: "複数サイトのメディアを一つの CLI でダウンロード。",
    href: "https://github.com/nezumi0627/dler-kun",
  },
  {
    name: "Vyline",
    type: "Client",
    lang: "TypeScript",
    description: "自前プロトコルスタックで作る LINE Desktop の代替クライアント。",
    href: "https://github.com/nezumi0627/Vyline",
  },
  {
    name: "Vyline-Search",
    type: "Toolkit",
    lang: "TypeScript",
    description: "Desktop LINE 向け unpack／シンボル検索／逆コンパイルツールキット。",
    href: "https://github.com/nezumi0627/Vyline-Search",
  },
  {
    name: "nezu-app",
    type: "App",
    lang: "Swift",
    description: "GitHub Actions 上でビルドできるアプリケーション例。",
    href: "https://github.com/nezumi0627/nezu-app",
  },
  {
    name: "Agent-i-py",
    type: "Client",
    lang: "Python",
    description: "LINE AI（Agent I）の Pythonic クライアント。WebView／Native 両 API に対応。",
    href: "https://github.com/nezumi0627/Agent-i-py",
  },
  {
    name: "ClawBridge",
    type: "Bridge",
    lang: "Python",
    description: "デスクトップと AI を繋ぐブリッジツール（Beta・MIT）。",
    href: "https://github.com/nezumi0627/ClawBridge",
  },
  {
    name: "New-Discord-Server-Less-Template",
    type: "Template",
    lang: "JavaScript",
    description: "Glitch＋GAS で無料運用するサーバーレス Discord Bot テンプレート。",
    href: "https://github.com/nezumi0627/New-Discord-Server-Less-Template",
  },
];

export const stack = [
  "TypeScript",
  "Python",
  "Swift",
  "React",
  "Astro",
  "Node.js",
  "PWA",
  "iOS",
  "Automation",
];

export const now = ["Wagent", "ClawBridge", "nezu-app"];

export const socials = [
  { label: "X / Twitter", href: "https://x.com/nezum1n1um", handle: "@nezum1n1um" },
  { label: "GitHub", href: "https://github.com/nezumi0627", handle: "nezumi0627" },
  {
    label: "Discord",
    href: "https://discord.com/users/1528045413796413461",
    handle: "discord",
  },
  { label: "note", href: "https://note.com/nezumi0627", handle: "ねずみにうむ" },
];

export const posts = [
  {
    title: "自己紹介｜はじめてのnote",
    date: "2024.12.29 21:30",
    href: "https://note.com/nezumi0627/n/n460a5e933bc2",
  },
  {
    title: "Galaxy A21(SC-42A)のroot化手順",
    date: "2024.12.29 23:01",
    href: "https://note.com/nezumi0627/n/ndb84bf40cb86",
  },
];
