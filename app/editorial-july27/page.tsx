import type { Metadata } from "next";
import { EditorialExperiment } from "./EditorialExperiment";

export const metadata: Metadata = {
  title: "27. července — tři způsoby vyprávění",
  description: "Kyoto, Fushimi Inari a první neonový večer v Osace ve třech redakčních podobách.",
};

export default function EditorialJuly27Page() {
  return <EditorialExperiment />;
}
