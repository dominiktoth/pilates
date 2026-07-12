import Link from "next/link";
import { registerMember } from "@/app/tagok/actions";
import { AuthCard, AuthField, AuthSubmit } from "@/components/site/AuthCard";

export const metadata = { title: "Regisztráció | The Pilates Hub" };

const errors: Record<string, string> = {
  adatok: "Kérjük, tölts ki minden mezőt; a jelszó legalább 8 karakter legyen.",
  letezik: "Ezzel az e-mail címmel már regisztráltak. Lépj be helyette.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ hiba?: string }>;
}) {
  const { hiba } = await searchParams;

  return (
    <AuthCard
      title="Regisztráció"
      lede="A regisztráció ingyenes. A tagságot a stúdió adja kiemelt vendégeinek, ezzel nyílik meg a zárt videótár és a tagoknak szóló események."
    >
      {hiba && errors[hiba] && (
        <p className="mt-5 rounded-lg border border-red-900/20 bg-red-900/5 px-4 py-3 text-sm text-red-900">
          {errors[hiba]}
        </p>
      )}
      <form action={registerMember} className="mt-8 flex flex-col gap-5">
        <AuthField label="Név" name="name" autoComplete="name" />
        <AuthField label="E-mail" name="email" type="email" autoComplete="email" />
        <AuthField
          label="Jelszó (legalább 8 karakter)"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
        />
        <AuthSubmit>Regisztrálok</AuthSubmit>
      </form>
      <p className="mt-8 text-sm text-charcoal/70">
        Van már fiókod?{" "}
        <Link href="/belepes" className="text-clay underline underline-offset-4 hover:text-charcoal">
          Lépj be itt.
        </Link>
      </p>
    </AuthCard>
  );
}
