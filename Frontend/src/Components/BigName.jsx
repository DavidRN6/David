export const TITLE_POS =
  "pointer-events-none inset-x-0 top-[14dvh] select-none px-[4.5vw] md:top-[17dvh] md:px-0";

export const TITLE_TEXT =
  "text-left font-semibold uppercase leading-[0.85] tracking-[-0.04em] md:text-center";

export const NameLines = () => (
  <>
    {/* سطر 1: موبايل = David فوق Raoof / ديسكتوب = David Raoof جنب بعض */}
    <span className="block md:whitespace-nowrap">
      <span className="block whitespace-nowrap text-[30vw] md:inline md:text-[14vw]">
        David
      </span>{" "}
      <span className="block whitespace-nowrap text-[27vw] md:inline md:text-[14vw]">
        Raoof
      </span>
    </span>
    {/* سطر 2 */}
    <span className="block whitespace-nowrap text-[18vw] md:text-[14vw]">
      Nesralla
    </span>
  </>
);
