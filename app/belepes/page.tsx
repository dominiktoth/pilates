import Link from "next/link";
import { loginMember } from "@/app/tagok/actions";
import { AuthCard, AuthField, AuthSubmit } from "@/components/site/AuthCard";

export const metadata = { title: "Belépés | The Pilates Hub" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ hiba?: string }>;
}) {
  const { hiba } = await searchParams;

  return (
    <AuthCard title="Belépés" lede="Lépj be a fiókodba a tagsági tartalmakhoz.">
      {hiba && (
        <p className="mt-5 rounded-lg border border-red-900/20 bg-red-900/5 px-4 py-3 text-sm text-red-900">
          Hibás e-mail cím vagy jelszó.
        </p>
      )}
      <form action={loginMember} className="mt-8 flex flex-col gap-5">
        <AuthField label="E-mail" name="email" type="email" autoComplete="email" />
        <AuthField
          label="Jelszó"
          name="password"
          type="password"
          autoComplete="current-password"
        />
        <AuthSubmit>Belépés</AuthSubmit>
      </form>
      <p className="mt-8 text-sm text-charcoal/70">
        Még nincs fiókod?{" "}
        <Link
          href="/regisztracio"
          className="text-clay underline underline-offset-4 hover:text-charcoal"
        >
          Regisztrálj ingyen.
        </Link>
      </p>
    </AuthCard>
  );
}
