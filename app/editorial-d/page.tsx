import type { Metadata } from "next";
import { PrototypeD } from "./PrototypeD";

export const metadata: Metadata = {
  title: "Prototype D — tři dny jedním proudem",
  description: "26.–28. července: souvislý rodinný cestopis z Kyota přes Fushimi Inari do Osaky.",
};

export default function PrototypeDPage() {
  return <PrototypeD />;
}
