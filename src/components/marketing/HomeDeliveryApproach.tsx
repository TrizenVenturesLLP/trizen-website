import ProcessSteps from "@/components/marketing/ProcessSteps";
import { engagementTimeline } from "@/content/marketingExtras";

const HomeDeliveryApproach = () => (
  <section
    className="border-b border-zinc-200 bg-slate-50 py-[72px] lg:py-28"
    aria-label="How we deliver"
  >
    <div className="container mx-auto px-4">
      <ProcessSteps
        steps={engagementTimeline}
        eyebrow="How we deliver"
        title="From business challenge to measurable progress"
        description="A collaborative path from understanding the opportunity to building, launching, and improving the solution."
      />
    </div>
  </section>
);

export default HomeDeliveryApproach;
