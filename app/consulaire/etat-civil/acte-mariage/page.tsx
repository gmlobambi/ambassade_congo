import { ServicePage, serviceMetadata } from "@/components/ServicePage";
export const metadata = serviceMetadata("etat-civil/acte-mariage");
export default function Page() {
  return <ServicePage slug="etat-civil/acte-mariage" />;
}
