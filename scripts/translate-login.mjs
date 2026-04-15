import fs from 'fs';

const enPath = 'messages/en.json';
const dePath = 'messages/de.json';
const targetPath = 'src/app/[locale]/(auth)/login/page.tsx';

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let de = JSON.parse(fs.readFileSync(dePath, 'utf8'));

en.Login = {
  welcome: "Welcome back",
  desc: "Sign in to your ShareTab account",
  email: "Email",
  password: "Password",
  forgot: "Forgot password?",
  signing_in: "Signing in...",
  sign_in: "Sign in",
  or: "or",
  magic_link_btn: "Sign in with email link",
  magic_link_desc: "We'll send you a magic link to sign in without a password. You can change your password from Settings once signed in.",
  sending: "Sending...",
  send_magic: "Send magic link",
  sign_pwd_btn: "Sign in with password",
  no_account: "Don't have an account?",
  create: "Create one",
  just_split: "Just need to split a bill?",
  split_guest: "Split without an account",
  err_invalid: "Invalid email or password",
  err_magic: "Could not send magic link. Is email configured?"
};

de.Login = {
  welcome: "Willkommen zurück",
  desc: "Melden Sie sich bei Ihrem ShareTab-Konto an",
  email: "E-Mail",
  password: "Passwort",
  forgot: "Passwort vergessen?",
  signing_in: "Anmelden...",
  sign_in: "Anmelden",
  or: "oder",
  magic_link_btn: "Mit E-Mail-Link anmelden",
  magic_link_desc: "Wir senden Ihnen einen Magic Link, um sich ohne Passwort anzumelden. Sie können Ihr Passwort später in den Einstellungen ändern.",
  sending: "Senden...",
  send_magic: "Magic Link senden",
  sign_pwd_btn: "Mit Passwort anmelden",
  no_account: "Haben Sie kein Konto?",
  create: "Konto erstellen",
  just_split: "Müssen Sie nur eine Rechnung teilen?",
  split_guest: "Ohne Konto teilen",
  err_invalid: "Ungültige E-Mail oder Passwort",
  err_magic: "Magic Link konnte nicht gesendet werden. Ist E-Mail konfiguriert?"
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(dePath, JSON.stringify(de, null, 2));

if (fs.existsSync(targetPath)) {
  let fileContent = fs.readFileSync(targetPath, 'utf8');

  if (!fileContent.includes('useTranslations')) {
    fileContent = fileContent.replace('import Link from "next/link";', 'import Link from "next/link";\nimport { useTranslations } from "next-intl";');

    fileContent = fileContent.replace('export default function LoginPage() {', 'export default function LoginPage() {\n  const t = useTranslations("Login");');

    fileContent = fileContent.replace(/"Invalid email or password"/g, 't("err_invalid")');
    fileContent = fileContent.replace(/"Could not send magic link\. Is email configured\?"/g, 't("err_magic")');

    fileContent = fileContent.replace(/>Welcome bac\\nk<\/CardTitle>/, '>{t("welcome")}</CardTitle>');
    fileContent = fileContent.replace(/>Welcome back<\/CardTitle>/, '>{t("welcome")}</CardTitle>');
    
    fileContent = fileContent.replace(/>Sign in to your ShareTab account<\/Card\\nDescription>/, '>{t("desc")}</CardDescription>');
    fileContent = fileContent.replace(/>Sign in to your ShareTab account<\/CardDescription>/, '>{t("desc")}</CardDescription>');

    fileContent = fileContent.replace(/>Email<\/Label>/g, '>{t("email")}</Label>');
    fileContent = fileContent.replace(/>Password<\/Label>/g, '>{t("password")}</Label>');
    
    fileContent = fileContent.replace(/>\n\s*Forgot password\?\n\s*<\/button>/, '>{t("forgot")}</button>');
    fileContent = fileContent.replace(/>Forgot password\?<\/button>/, '>{t("forgot")}</button>');

    fileContent = fileContent.replace(/\{loading \? "Signing in\.\.\." : "Sign in"\}/g, '{loading ? t("signing_in") : t("sign_in")}');
    
    fileContent = fileContent.replace(/>\n\s*or\n\s*<\/span>/g, '>{t("or")}</span>');
    fileContent = fileContent.replace(/>or<\/span>/g, '>{t("or")}</span>');

    fileContent = fileContent.replace(/>\n\s*Sign in with email link\n\s*<\/Button>/g, '>\n              {t("magic_link_btn")}\n            </Button>');
    fileContent = fileContent.replace(/Sign in with email link/g, '{t("magic_link_btn")}');
    
    fileContent = fileContent.replace(/We&apos;ll send you a magic link to sign in without a password\.\n\s*You can change your password from Settings once signed in\./g, '{t("magic_link_desc")}');
    fileContent = fileContent.replace(/We&apos;ll send you a magic link to sign in without a password\. You can change your password from Settings once signed in\./g, '{t("magic_link_desc")}');

    fileContent = fileContent.replace(/\{magicLinkSending \? "Sending\.\.\." : "Send magic link"\}/g, '{magicLinkSending ? t("sending") : t("send_magic")}');
    fileContent = fileContent.replace(/Sign in with password/g, '{t("sign_pwd_btn")}');

    fileContent = fileContent.replace(/Don&apos;t have an account\?\{" "\}/g, '{t("no_account")}{" "}');
    fileContent = fileContent.replace(/Create one/g, '{t("create")}');

    fileContent = fileContent.replace(/Just need to split a bill\?\{" "\}/g, '{t("just_split")}{" "}');
    fileContent = fileContent.replace(/Split without an account/g, '{t("split_guest")}');

    fs.writeFileSync(targetPath, fileContent);
  }
}
