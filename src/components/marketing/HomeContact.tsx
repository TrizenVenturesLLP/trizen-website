import { useState, type FormEvent } from "react";
import { CalendarDays, Send } from "lucide-react";
import ShootingStars from "@/components/animata/background/shooting-stars";
import FadeIn from "@/components/marketing/FadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/content/site";
import { API_ENDPOINTS } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const HomeContact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const scope = String(data.get("scope") ?? "").trim();
    setSubmitting(true);
    try {
      const response = await fetch(API_ENDPOINTS.PROJECT_ENQUIRIES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, scope }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send your enquiry");
      }

      form.reset();
      toast({
        title: "Project enquiry sent",
        description: "Thanks for reaching out. The Trizen team will be in touch.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Could not send your enquiry",
        description: error instanceof Error ? error.message : `Please try again or email ${siteConfig.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-indigo-200/20"
      aria-labelledby="home-contact-title"
    >
      <ShootingStars>
        <div className="container mx-auto grid items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:gap-10 lg:py-16">
          <FadeIn className="max-w-xl">
            <h2
              id="home-contact-title"
              className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl"
            >
              Contact
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-200">
              Tell us what you want to improve. We&apos;ll help you find a practical
              technology path and the right next step.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-slate-200 sm:flex-row sm:gap-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="min-h-8 w-fit underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                {siteConfig.email}
              </a>
              {siteConfig.phoneNumbers.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="min-h-8 w-fit underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  {phone.display}
                </a>
              ))}
            </div>
            <Button
              asChild
              variant="outline"
              className="mt-6 min-h-11 border-white/30 bg-white/10 text-white hover:border-white/50 hover:bg-white/20 hover:text-white"
            >
              <a
                href={siteConfig.consultationHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Consultation
                <CalendarDays className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </FadeIn>

          <FadeIn delay={0.08} className="w-full lg:justify-self-end">
            <form
              onSubmit={handleSubmit}
              className="mx-auto flex w-full max-w-[500px] flex-col gap-3 rounded-2xl border border-white/70 bg-white p-4 shadow-2xl shadow-black/20 sm:p-5"
            >
              <div className="mb-1">
                <h3 className="text-lg font-semibold tracking-tight text-zinc-900">
                  Tell us about your project
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                  Share a few details and we&apos;ll help with next steps.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="home-contact-name">Name</Label>
                  <Input
                    id="home-contact-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="home-contact-email">Work email</Label>
                  <Input
                    id="home-contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="home-contact-company">Company</Label>
                <Input
                  id="home-contact-company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Organization name"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="home-contact-scope">Project scope</Label>
                <Textarea
                  id="home-contact-scope"
                  name="scope"
                  rows={3}
                  placeholder="What are you looking to improve?"
                  required
                />
              </div>
              <p className="text-xs leading-relaxed text-zinc-500">
                Your enquiry will be sent to the Trizen team. We&apos;ll follow up by email.
              </p>
              <Button
                type="submit"
              className="min-h-11 self-start"
                disabled={submitting}
              >
                {submitting ? "Sending…" : "Send project enquiry"}
                <Send className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
          </FadeIn>
        </div>
      </ShootingStars>
    </section>
  );
};

export default HomeContact;
