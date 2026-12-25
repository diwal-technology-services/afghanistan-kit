const PERSIAN = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC = '٠١٢٣٤٥٦٧٨٩';

/** 0-9 to ۰-۹. */
export const toFarsiDigits = (value) => String(value).replace(/[0-9]/g, (d) => PERSIAN[d]);

/** Persian and Arabic digits to 0-9, for parsing what people type. */
export const toLatinDigits = (value) =>
  String(value).replace(/[۰-۹٠-٩]/g, (d) => {
    const i = PERSIAN.indexOf(d);
    return String(i >= 0 ? i : ARABIC.indexOf(d));
  });
