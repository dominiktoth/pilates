import Image from "next/image";
import Link from "next/link";

// Közös keret a regisztrációs és belépő oldalakhoz: boltíves,
// meleg fényű kártya a stúdió nyelvén.
export function AuthCard({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="relative isolate flex min-h-[100dvh] items-center justify-center overflow-hidden px-6 py-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/textures/curtain-light.webp"
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="glow-plaster absolute left-1/2 top-1/2 h-[80%] w-[70%] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="w-full max-w-md">
        <Link href="/" className="mb-10 flex justify-center">
          <Image
            src="/logo.webp"
            alt="The Pilates Hub"
            width={500}
            height={400}
            className="h-16 w-auto"
          />
        </Link>
        <div className="rounded-2xl border border-charcoal/10 bg-ivory/90 px-8 py-10 shadow-[0_24px_80px_rgba(110,96,82,0.15)] backdrop-blur-sm md:px-10">
          <h1 className="font-serif text-3xl font-light text-charcoal">{title}</h1>
          {lede && (
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{lede}</p>
          )}
          {children}
        </div>
      </div>
    </main>
  );
}

export function AuthField({
  label,
  name,
  type = "text",
  autoComplete,
  minLength,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  minLength?: number;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.18em] text-clay">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        minLength={minLength}
        className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-clay"
      />
    </label>
  );
}

export function AuthSubmit({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="mt-2 rounded-full bg-charcoal px-8 py-4 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-clay active:translate-y-px"
    >
      {children}
    </button>
  );
}
