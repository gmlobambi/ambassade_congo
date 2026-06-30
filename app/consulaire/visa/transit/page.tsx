import { ServicePage, serviceMetadata } from "@/components/ServicePage";
export const metadata = serviceMetadata("visa/transit");
export default function Page() {
  return <ServicePage slug="visa/transit" />;
}
