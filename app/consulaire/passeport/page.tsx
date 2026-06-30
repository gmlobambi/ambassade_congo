import { ServicePage, serviceMetadata } from "@/components/ServicePage";
export const metadata = serviceMetadata("passeport");
export default function Page() {
  return <ServicePage slug="passeport" />;
}
