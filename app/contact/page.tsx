import { PageHeader } from "@/components/PageHeader";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Contact",
  description:
    "Talk to the Rutter team about your product. We'll come back with a tailored proposal across the unified API, MCP, and embedded ERP layer.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what you're building."
        subtitle="A solutions engineer will get back to you within one business day."
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <form
            className="rounded-3xl border border-ink/10 bg-white p-8 shadow-card"
            action="#"
            method="post"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Work email" name="email" type="email" required placeholder="ada@yourcompany.com" />
              <Field label="Full name" name="name" required placeholder="Ada Lovelace" />
              <Field label="Company" name="company" required placeholder="Acme Bank" />
              <Field label="Role" name="role" placeholder="Head of Product" />
              <div className="sm:col-span-2">
                <label className="block">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                    Use case
                  </span>
                  <select
                    name="use_case"
                    className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                  >
                    <option>Bank Feeds / Embedded reconciliation</option>
                    <option>Bill Pay (AP) automation</option>
                    <option>Invoicing (AR) automation</option>
                    <option>Lending and underwriting</option>
                    <option>Cross-border payments & FX</option>
                    <option>Embedded ERP rollout</option>
                    <option>MCP / Agent integration</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
              <div className="sm:col-span-2">
                <label className="block">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                    Tell us a bit about your product
                  </span>
                  <textarea
                    name="message"
                    rows={5}
                    className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                    placeholder="What are you shipping, which ERPs / accounting systems do your customers use, and what's the timeline?"
                  />
                </label>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-ink-muted">
                By submitting, you agree to our privacy policy.
              </p>
              <button type="submit" className="btn-primary">
                Send to sales
              </button>
            </div>
          </form>

          <aside className="space-y-5">
            <Block
              icon="bolt"
              title="Talk to a solutions engineer"
              body="For active builds and time-sensitive evaluations. We'll loop in product and engineering as needed."
            />
            <Block
              icon="shield"
              title="Trust & security"
              body="SOC 2 Type II. Customer-controlled data residency on enterprise plans. DPAs available on request."
            />
            <Block
              icon="people"
              title="Already a customer?"
              body="Reach your dedicated Slack channel for product, engineering, and design support."
            />
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
        {label}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
      />
    </label>
  );
}

function Block({
  icon,
  title,
  body,
}: {
  icon: "bolt" | "shield" | "people";
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-cream p-6">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-ink-muted">{body}</p>
    </div>
  );
}
