import type { Event, Source } from "./types";
import { count, money, object, text, eventYear } from "./normalize";
import { currency, number } from "../utils";
export function createEvent(s: Source): Event | null {
  const r = object(s.raw);
  if (
    !r ||
    ![
      "Incorporation",
      "Share allotment",
      "Loan registered",
      "Loan repaid",
      "Director joined",
      "Director left",
    ].includes(s.form)
  )
    return null;
  let title = s.form as string,
    description = "";
  if (s.form === "Incorporation") {
    title = "Company incorporation";
    const directors =
      Array.isArray(r.directors) && r.directors.every((v) => text(v))
        ? r.directors.join(", ")
        : "Directors unavailable";
    const capital = money(r.capital_inr, "rupees", s.key);
    description = `Capital recorded: ${capital.value === null || capital.value < 0 ? "unavailable" : currency(capital.value)}. Directors: ${directors}.`;
  } else if (s.form === "Share allotment") {
    const shares = count(r.shares, s.key),
      raised = money(r.raised_inr, "rupees", s.key);
    description = `${shares.value === null ? "Share count unavailable" : number(shares.value) + " shares allotted"} · ${raised.value === null || raised.value < 0 ? "Amount unavailable" : currency(raised.value) + " raised"}.`;
  } else if (s.form === "Loan registered" || s.form === "Loan repaid") {
    title =
      s.form === "Loan registered"
        ? "Loan registration filed"
        : "Loan repayment filed";
    const amount = money(r.amount_inr, "rupees", s.key);
    description = `${text(r.lender) ?? "Lender unavailable"} · ${amount.value === null || amount.value < 0 ? "Amount unavailable" : currency(amount.value)}.`;
  } else {
    title =
      s.form === "Director joined"
        ? "Director appointment recorded"
        : "Director departure recorded";
    description = text(r.name) ?? "Director name unavailable";
  }
  return {
    key: s.key,
    date: s.date,
    year: eventYear(s.date),
    type: s.form,
    title,
    description,
    refs: [s.key],
    warning:
      s.status === "Invalid" ? "Some source information is invalid." : null,
  };
}
