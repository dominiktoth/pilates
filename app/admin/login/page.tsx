import { login } from "@/app/admin/actions";

export const metadata = { title: "Sign in | The Pilates Hub" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-sand/60 px-6 text-charcoal">
      <div className="w-full max-w-sm border border-charcoal/10 bg-ivory px-10 py-12">
        <p className="font-serif text-3xl font-light leading-tight">The Pilates Hub</p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-umber">
          Studio admin
        </p>

        <form action={login} className="mt-10 flex flex-col gap-6">
          <label className="flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-umber">
              Password
            </span>
            <input
              type="password"
              name="password"
              required
              autoFocus
              className="border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-charcoal"
            />
          </label>
          {error && (
            <p className="text-sm text-red-900">Wrong password. Please try again.</p>
          )}
          <button
            type="submit"
            className="bg-charcoal py-3 text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-umber active:translate-y-px"
          >
            Sign in
          </button>
        </form>
      </div>
    </main>
  );
}
