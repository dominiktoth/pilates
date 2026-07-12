// Shared admin primitives, styled to the brand: square corners, ivory
// surfaces, serif display headings, quiet uppercase micro labels.

export function PageTitle({
  title,
  lede,
}: {
  title: string;
  lede?: string;
}) {
  return (
    <header className="border-b border-charcoal/10 pb-8">
      <h1 className="font-serif text-5xl font-light leading-[1.02]">{title}</h1>
      {lede && <p className="mt-3 max-w-[60ch] text-sm text-charcoal/60">{lede}</p>}
    </header>
  );
}

export function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required = true,
  className = "",
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
  className?: string;
  placeholder?: string;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[11px] uppercase tracking-[0.18em] text-umber">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-charcoal"
      />
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  rows = 3,
  required = true,
  className = "",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[11px] uppercase tracking-[0.18em] text-umber">{label}</span>
      <textarea
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        required={required}
        className="resize-y border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm leading-relaxed text-charcoal outline-none transition-colors focus:border-charcoal"
      />
    </label>
  );
}

export function SaveButton({ children = "Mentés" }: { children?: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="bg-charcoal px-6 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-umber active:translate-y-px"
    >
      {children}
    </button>
  );
}

export function DangerButton({ children = "Törlés" }: { children?: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="border border-charcoal/25 px-6 py-2.5 text-[11px] uppercase tracking-[0.18em] text-charcoal/60 transition-colors hover:border-red-900/50 hover:text-red-900 active:translate-y-px"
    >
      {children}
    </button>
  );
}

// Collapsible "add new" panel so lists stay calm by default.
export function AddPanel({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border border-charcoal/15 bg-sand/40">
      <summary className="flex cursor-pointer items-center justify-between px-6 py-4">
        <span className="font-serif text-xl font-light">{label}</span>
        <span
          className="text-xl font-light text-taupe transition-transform duration-300 group-open:rotate-45"
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      <div className="border-t border-charcoal/10 px-6 py-6">{children}</div>
    </details>
  );
}

export function Row({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-charcoal/10 bg-ivory px-6 py-6 transition-colors hover:border-charcoal/25">
      {children}
    </div>
  );
}

/* eslint-disable @next/next/no-img-element */
// Képfeltöltő mező: mutatja a jelenlegi képet, és fájlt fogad.
// A szerver-action a `${name}File` fájlt menti; ha nincs új fájl,
// a rejtett mezőben őrzött jelenlegi érték marad.
export function ImageField({
  label,
  name,
  defaultValue = "",
  required = false,
  className = "",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[11px] uppercase tracking-[0.18em] text-umber">{label}</span>
      <div className="flex items-center gap-4">
        {defaultValue ? (
          <img
            src={defaultValue}
            alt=""
            className="h-28 w-24 shrink-0 rounded-lg object-cover"
          />
        ) : null}
        <input
          type="file"
          name={`${name}File`}
          accept="image/*"
          required={required && !defaultValue}
          className="w-full text-sm text-charcoal/70 file:mr-4 file:cursor-pointer file:border file:border-charcoal/25 file:bg-ivory file:px-4 file:py-2 file:text-[11px] file:uppercase file:tracking-[0.18em] file:text-charcoal hover:file:border-charcoal"
        />
      </div>
      <input type="hidden" name={name} value={defaultValue} />
    </div>
  );
}
