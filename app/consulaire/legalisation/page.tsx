import { ServicePage, serviceMetadata } from "@/components/ServicePage";
export const metadata = serviceMetadata("legalisation");
export default function Page() {
  return <ServicePage slug="legalisation" />;
}
