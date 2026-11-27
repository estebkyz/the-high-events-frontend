import { EMPRESA } from "@/constants/empresa"

/** Logotipo; en pantallas angostas solo se ve el ícono. */
export function BrandMark() {
  return (
    <p className="flex items-center gap-2 text-[14px] font-semibold text-topbar-ink whitespace-nowrap">
      <img
        src={EMPRESA.logo.blanco}
        alt=""
        aria-hidden="true"
        className="size-7 shrink-0"
      />
      <span className="max-md:sr-only">{EMPRESA.nombre}</span>
    </p>
  )
}
