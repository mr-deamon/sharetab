import fs from 'fs';

const enPath = 'messages/en.json';
const dePath = 'messages/de.json';
const sidebarPath = 'src/components/layout/sidebar.tsx';

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let de = JSON.parse(fs.readFileSync(dePath, 'utf8'));

en.Sidebar = {
  nav: {
    dashboard: "Dashboard",
    groups: "Groups",
    split: "Quick Split",
    admin: "Admin"
  },
  sponsor: {
    title: "Support ShareTab",
    desc: "ShareTab is free and open source. If it saves you time, consider sponsoring development.",
    btn: "Sponsor on GitHub"
  },
  user: {
    default_name: "User",
    settings: "Settings",
    sign_out: "Sign out"
  }
};

de.Sidebar = {
  nav: {
    dashboard: "Dashboard",
    groups: "Gruppen",
    split: "Schnellteiler",
    admin: "Admin"
  },
  sponsor: {
    title: "ShareTab unterstützen",
    desc: "ShareTab ist kostenlos und Open Source. Wenn es dir Zeit spart, überlege dir, die Entwicklung zu sponsern.",
    btn: "Auf GitHub sponsern"
  },
  user: {
    default_name: "Benutzer",
    settings: "Einstellungen",
    sign_out: "Abmelden"
  }
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(dePath, JSON.stringify(de, null, 2));

let sidebar = fs.readFileSync(sidebarPath, 'utf8');

sidebar = sidebar.replace('import { ThemeToggle } from "@/components/layout/theme-toggle";', 'import { ThemeToggle } from "@/components/layout/theme-toggle";\nimport { useTranslations } from "next-intl";');
sidebar = sidebar.replace(/function SponsorBanner\(\) \{/, 'function SponsorBanner() {\n  const t = useTranslations("Sidebar.sponsor");');
sidebar = sidebar.replace(/<span className="text-xs font-semibold text-foreground">Support ShareT\n?ab<\/span>/, '<span className="text-xs font-semibold text-foreground">{t("title")}</span>');
sidebar = sidebar.replace(/<p className="text-xs text-muted-foreground mb-2\.5 leading-relaxed">\n\s*ShareTab is free and open source\. If it saves you time, consider spons\n?oring development\.\s*<\/p>/, '<p className="text-xs text-muted-foreground mb-2.5 leading-relaxed">{t("desc")}</p>');
sidebar = sidebar.replace(/Sponsor on GitHub/, '{t("btn")}');

sidebar = sidebar.replace(/const navItems = \[\s*\{ href: "\/dashboard", label: "Dashboard", icon: LayoutDashboard \},\s*\{ href: "\/groups", label: "Groups", icon: Users \},\s*\{ href: "\/split", label: "Quick Split", icon: Receipt \},\s*\];/, 'const navItems = [\n  { href: "/dashboard", labelKey: "dashboard", icon: LayoutDashboard },\n  { href: "/groups", labelKey: "groups", icon: Users },\n  { href: "/split", labelKey: "split", icon: Receipt },\n];');

sidebar = sidebar.replace(/export function AppSidebar\(\{[\s\S]*?\}\) \{/, (match) => match + '\n  const t = useTranslations("Sidebar.nav");\n  const tUser = useTranslations("Sidebar.user");');

sidebar = sidebar.replace(/\{item\.label\}/, '{t(item.labelKey as any)}');
sidebar = sidebar.replace(/>Admin</, '>{t("admin")}<');
sidebar = sidebar.replace(/\{user\.name \?\? "User"\}/, '{user.name ?? tUser("default_name")}');
sidebar = sidebar.replace(/Settings/, '{tUser("settings")}');
sidebar = sidebar.replace(/Sign out/, '{tUser("sign_out")}');

fs.writeFileSync(sidebarPath, sidebar);
