import fs from 'fs';

const enPath = 'messages/en.json';
const dePath = 'messages/de.json';
const targetPath = 'src/app/[locale]/(auth)/verify-request/page.tsx';

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let de = JSON.parse(fs.readFileSync(dePath, 'utf8'));

en.VerifyRequest = {
  title: "Check your email",
  desc: "A sign-in link has been sent to your email address.",
  p1: "Click the link in the email to sign in. The link will expire in 24 hours.",
  p2: "If you don't see the email, check your spam folder.",
  back: "Back to sign in"
};

de.VerifyRequest = {
  title: "Überprüfen Sie Ihre E-Mail",
  desc: "Ein Anmeldelink wurde an Ihre E-Mail-Adresse gesendet.",
  p1: "Klicken Sie auf den Link in der E-Mail, um sich anzumelden. Der Link läuft in 24 Stunden ab.",
  p2: "Wenn Sie die E-Mail nicht sehen, überprüfen Sie Ihren Spam-Ordner.",
  back: "Zurück zur Anmeldung"
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(dePath, JSON.stringify(de, null, 2));

if (fs.existsSync(targetPath)) {
  let fileContent = fs.readFileSync(targetPath, 'utf8');

  if (!fileContent.includes('useTranslations')) {
    fileContent = fileContent.replace('import Link from "next/link";', 'import Link from "next/link";\nimport { useTranslations } from "next-intl";');

    fileContent = fileContent.replace('export default function VerifyRequestPage() {', 'export default function VerifyRequestPage() {\n  const t = useTranslations("VerifyRequest");');

    fileContent = fileContent.replace('<CardTitle className="text-2xl">Check your email</CardTitle>', '<CardTitle className="text-2xl">{t("title")}</CardTitle>');
    fileContent = fileContent.replace('A sign-in link has been sent to your email address.', '{t("desc")}');
    fileContent = fileContent.replace('Click the link in the email to sign in. The link will expire in 24 hours.', '{t("p1")}');
    fileContent = fileContent.replace("If you don&apos;t see the email, check your spam folder.", '{t("p2")}');
    fileContent = fileContent.replace('Back to sign in', '{t("back")}');

    fs.writeFileSync(targetPath, fileContent);
  }
}