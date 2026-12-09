import InnerBanner from "@/components/Inner-banner";
import OMPage from "@/components/OM-Page";
import OM2Page from "@/components/OM2-Page";

export const metadata = {
  title: "Solar Operation & Maintenance (O&M) | Renfra Energy",
  description:
    "Renfra Energy provides proactive Solar O&M services to maximize energy generation, plant reliability, and long-term asset value across utility-scale and rooftop projects.",
};

export default function OperationsMaintenance2() {
  return (
    <>
      <InnerBanner
        title="Solar Operation & Maintenance (O&M)"
        bgImage="/images/operation-banner.svg"
      />
      <OM2Page />
      {/* <OMPage /> */}
    </>
  );
}
