import { ServicePage, serviceMetadata } from "@/components/ServicePage";
export const metadata = serviceMetadata("visa/tourisme");
export default function Page() {
  return <ServicePage slug="visa/tourisme" />;
}
