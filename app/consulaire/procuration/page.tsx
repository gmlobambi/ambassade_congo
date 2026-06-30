import { ServicePage, serviceMetadata } from "@/components/ServicePage";
export const metadata = serviceMetadata("procuration");
export default function Page() {
  return <ServicePage slug="procuration" />;
}
