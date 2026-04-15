import fs from 'fs';

const enPath = 'messages/en.json';
const dePath = 'messages/de.json';
const targetPath = 'src/app/[locale]/(app)/dashboard/page.tsx';

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let de = JSON.parse(fs.readFileSync(dePath, 'utf8'));

en.Dashboard = {
  title: "Dashboard",
  new_group: "New Group",
  you_are_owed: "You are owed",
  you_owe: "You owe",
  people_who_owe_you: "People who owe you",
  people_you_owe: "People you owe",
  all_settled_up: "All settled up",
  your_groups: "Your Groups",
  no_groups_yet: "No groups yet. Create one to get started!",
  create_group: "Create Group",
  settled_up: "Settled up",
  show_all_groups: "Show all {count} groups",
  archived_groups: "{count, plural, =1 {1 archived group} other {# archived groups}}"
};

de.Dashboard = {
  title: "Dashboard",
  new_group: "Neue Gruppe",
  you_are_owed: "Dir wird geschuldet",
  you_owe: "Du schuldest",
  people_who_owe_you: "Personen, die dir Geld schulden",
  people_you_owe: "Personen, denen du Geld schuldest",
  all_settled_up: "Alles ausgeglichen",
  your_groups: "Deine Gruppen",
  no_groups_yet: "Noch keine Gruppen. Erstelle eine, um loszulegen!",
  create_group: "Gruppe erstellen",
  settled_up: "Ausgeglichen",
  show_all_groups: "Alle {count} Gruppen anzeigen",
  archived_groups: "{count, plural, =1 {1 archivierte Gruppe} other {# archivierte Gruppen}}"
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(dePath, JSON.stringify(de, null, 2));

if (fs.existsSync(targetPath)) {
  let fileContent = fs.readFileSync(targetPath, 'utf8');

  if (!fileContent.includes('useTranslations')) {
    fileContent = fileContent.replace('import Link from "next/link";', 'import Link from "next/link";\nimport { useTranslations } from "next-intl";');
    
    fileContent = fileContent.replace('export default function DashboardPage() {', 'export default function DashboardPage() {\n  const t = useTranslations("Dashboard");');

    fileContent = fileContent.replace(/>Dashboard<\/h1>/, '>{t("title")}</h1>');
    
    fileContent = fileContent.replace(/<Plus className="mr-2 h-4 w-4" \/>\n\s*New Group\n\s*<\/Button>/, '<Plus className="mr-2 h-4 w-4" />\n          {t("new_group")}\n        </Button>');

    fileContent = fileContent.replace(/>\n\s*You are owed\n\s*<\/CardTitle>/, '>\n              {t("you_are_owed")}\n            </CardTitle>');
    fileContent = fileContent.replace(/>\n\s*You owe\n\s*<\/CardTitle>/, '>\n              {t("you_owe")}\n            </CardTitle>');

    fileContent = fileContent.replace(/<ArrowDownLeft className="h-4 w-4 text-green-600 dark:text-green-[a-z0-9]+" \/>\n\s*People who owe you/, '<ArrowDownLeft className="h-4 w-4 text-green-600 dark:text-green-400" />\n              {t("people_who_owe_you")}');
    fileContent = fileContent.replace(/<ArrowUpRight className="h-4 w-4 text-red-600 dark:text-red-400" \/>\n\s*People you owe/, '<ArrowUpRight className="h-4 w-4 text-red-600 dark:text-red-400" />\n              {t("people_you_owe")}');

    fileContent = fileContent.replace(/>\n\s*All settled up\n\s*<\/p>/g, '>\n                {t("all_settled_up")}\n              </p>');

    fileContent = fileContent.replace(/>Your Groups<\/h2>/, '>{t("your_groups")}</h2>');

    fileContent = fileContent.replace(/>\n\s*No groups yet\. Create one to get started!\n\s*<\/p>/, '>\n                {t("no_groups_yet")}\n              </p>');

    fileContent = fileContent.replace(/<Plus className="mr-2 h-4 w-4" \/>\n\s*Create Group\n\s*<\/Button>/, '<Plus className="mr-2 h-4 w-4" />\n                {t("create_group")}\n              </Button>');

    fileContent = fileContent.replace(/>Settled up<\/span>/, '>{t("settled_up")}</span>');

    fileContent = fileContent.replace(/Show all \{groups.data\?\.length\} groups/g, '{t("show_all_groups", { count: groups.data?.length ?? 0 })}');

    fileContent = fileContent.replace(/\{archivedGroups\.data\?\.length\} archived group\{archivedGroups\.data\?\.length !== 1 \? "s" : ""\}/g, '{t("archived_groups", { count: archivedGroups.data?.length ?? 0 })}');

    fs.writeFileSync(targetPath, fileContent);
  }
}
