import { useEffect, useState } from "react";

const Marketing = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 150);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80"
          alt="Marketing Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-zinc-950/90" />
      </div>

      {/* HERO */}
      <section
        className={`relative z-10 max-w-5xl mx-auto px-6 pt-36 pb-32 text-center
        transition-all duration-[1200ms]
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h1 className="text-5xl font-semibold mb-10">Marketing</h1>

        <p className="text-zinc-200 text-lg leading-relaxed mb-6">
          Marketing is the art and science of understanding people, building
          trust, and creating value that turns attention into long-term growth.
        </p>

        <p className="text-zinc-300 max-w-4xl mx-auto leading-relaxed">
          A strong marketing system connects brand, product, and audience
          through strategy, content, performance, and data—so every action has
          a measurable impact.
        </p>
      </section>

      {/* WHAT IS MARKETING */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            What is Marketing?
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Marketing is the process of identifying customer needs, shaping a
              clear value proposition, and communicating that value through the
              right channels at the right time. It is not limited to ads—marketing
              influences product positioning, brand perception, pricing, customer
              experience, and retention.
            </p>

            <p>
              Modern marketing blends creativity with analytics. It uses research,
              storytelling, content systems, paid media, and performance tracking
              to improve reach and conversion. The strongest marketing strategies
              are built on understanding behavior, building trust, and delivering
              consistent value.
            </p>

            <p>
              When done correctly, marketing becomes a scalable engine that
              generates demand, strengthens brand equity, and supports sustainable
              growth.
            </p>
          </div>
        </div>
      </section>

      {/* CORE MARKETING SECTIONS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          Core Marketing Sections
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Brand Marketing",
              text:
                "Brand marketing builds identity, trust, and emotional connection. It defines the tone, personality, values, and promise that people associate with the brand.",
            },
            {
              title: "Product Marketing",
              text:
                "Product marketing focuses on positioning, messaging, and go-to-market strategy. It connects product features to real customer outcomes and competitive differentiation.",
            },
            {
              title: "Performance Marketing",
              text:
                "Performance marketing uses measurable campaigns across paid channels. It focuses on ROI, CAC, ROAS, conversion rates, and funnel efficiency.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                         transition-all duration-300
                         hover:border-amber-500/70 hover:bg-zinc-900
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-4 text-center group-hover:text-amber-400 transition">
                {item.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed text-center">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH & STRATEGY */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            Research & Strategy
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="group bg-zinc-950/60 border border-zinc-800 rounded-2xl p-8">
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80"
                alt="Marketing Research"
                className="rounded-xl mb-6 border border-zinc-800
                           transition-transform duration-300
                           group-hover:scale-105"
              />
              <h3 className="text-2xl font-semibold mb-4 text-center text-white">
                Market Research
              </h3>

              <div className="space-y-4 text-zinc-300 leading-relaxed text-center">
                <p>
                  Research is the foundation of marketing. It includes studying
                  customer behavior, competitive landscape, market size, pricing
                  expectations, and demand patterns. Strong research reduces
                  guesswork and improves decision quality.
                </p>
                <p>
                  Effective research combines qualitative insights (interviews,
                  feedback, usability tests) and quantitative data (surveys,
                  analytics, funnel performance). This combination helps build
                  accurate audience segments and clear positioning.
                </p>
                <p>
                  Research also helps teams identify the highest-impact channels,
                  validate product-market fit assumptions, and prioritize campaigns
                  that align with real demand.
                </p>
              </div>
            </div>

            <div className="group bg-zinc-950/60 border border-zinc-800 rounded-2xl p-8">
              <img
                src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80"
                alt="Marketing Strategy"
                className="rounded-xl mb-6 border border-zinc-800
                           transition-transform duration-300
                           group-hover:scale-105"
              />
              <h3 className="text-2xl font-semibold mb-4 text-center text-white">
                Strategy Building
              </h3>

              <div className="space-y-4 text-zinc-300 leading-relaxed text-center">
                <p>
                  Strategy turns research into direction. It defines the target
                  audience, the brand promise, the messaging framework, and the
                  channels that will be used to reach customers.
                </p>
                <p>
                  A good strategy also defines success metrics, budget allocation,
                  and timelines. It builds a structured system for campaigns that
                  can be tested, measured, and optimized.
                </p>
                <p>
                  Strategy aligns marketing with business goals, ensuring every
                  campaign supports growth outcomes rather than random activity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT MARKETING */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            Content Marketing
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Content marketing builds trust before the sale. It educates and
              influences customers through valuable information and storytelling.
              Content includes blogs, videos, social posts, newsletters, case
              studies, and landing pages.
            </p>

            <p>
              Strong content systems are designed around customer questions.
              They explain problems clearly, offer solutions, and support the
              decision process. This creates a predictable funnel where attention
              turns into engagement and engagement turns into leads.
            </p>

            <p>
              Content also supports brand positioning. It reinforces expertise,
              builds authority, and increases organic reach through search engines
              and social algorithms.
            </p>

            <p>
              Great content is consistent, clear, and aligned with audience intent.
              It should solve problems, reduce uncertainty, and make the next step
              obvious—whether that step is subscribing, requesting a demo, or
              making a purchase.
            </p>
          </div>
        </div>
      </section>

      {/* SEO & GROWTH */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          SEO, Growth & Lifecycle
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "SEO Marketing",
              text:
                "SEO improves visibility on search engines by optimizing content structure, keywords, technical performance, and user intent targeting. It compounds over time and drives high-intent traffic at a lower long-term cost.",
            },
            {
              title: "Growth Marketing",
              text:
                "Growth marketing focuses on rapid experimentation across the funnel. It tests messaging, pricing, landing pages, onboarding, and retention loops. The goal is to find scalable improvements through data-driven iteration.",
            },
            {
              title: "Lifecycle Marketing",
              text:
                "Lifecycle marketing builds retention systems through email, push notifications, personalization, loyalty programs, and customer re-engagement. It increases lifetime value and reduces churn.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                         transition-all duration-300
                         hover:border-amber-500/70 hover:bg-zinc-900
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-4 text-center group-hover:text-amber-400 transition">
                {item.title}
              </h3>

              <p className="text-zinc-300 text-sm leading-relaxed text-center">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL MEDIA & COMMUNITY */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            Social Media & Community
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="group bg-zinc-950/60 border border-zinc-800 rounded-2xl p-8">
              <img
                src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=80"
                alt="Social Media Marketing"
                className="rounded-xl mb-6 border border-zinc-800
                           transition-transform duration-300
                           group-hover:scale-105"
              />
              <h3 className="text-2xl font-semibold mb-4 text-center text-white">
                Social Media Marketing
              </h3>

              <div className="space-y-4 text-zinc-300 leading-relaxed text-center">
                <p>
                  Social media marketing builds awareness, communication, and
                  credibility. It combines content planning with a consistent
                  brand voice, engagement strategy, and community management.
                </p>
                <p>
                  The goal is not only views. The goal is to build trust and
                  turn followers into loyal customers through value-driven
                  content and interaction.
                </p>
                <p>
                  A strong social strategy includes content pillars, posting cadence,
                  creative direction, and analytics that measure reach, saves,
                  clicks, and conversions.
                </p>
              </div>
            </div>

            <div className="group bg-zinc-950/60 border border-zinc-800 rounded-2xl p-8">
              {/* FIXED IMAGE */}
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="Community Building"
                className="rounded-xl mb-6 border border-zinc-800
                           transition-transform duration-300
                           group-hover:scale-105"
              />
              <h3 className="text-2xl font-semibold mb-4 text-center text-white">
                Community Building
              </h3>

              <div className="space-y-4 text-zinc-300 leading-relaxed text-center">
                <p>
                  Community marketing turns customers into advocates. It creates
                  spaces where people share experiences, ask questions, and
                  connect around a brand identity.
                </p>
                <p>
                  Strong communities improve retention, generate referrals, and
                  provide constant feedback that strengthens product and messaging.
                </p>
                <p>
                  Community-building includes events, groups, creator programs,
                  loyalty experiences, and direct conversations that make users
                  feel like they belong.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAID ADS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            Paid Advertising & Performance
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Paid advertising accelerates growth by delivering targeted
              campaigns across channels like search, social media, display,
              and video. The key is to connect ads with landing pages that
              convert and funnels that retain.
            </p>

            <p>
              Performance marketing is based on measurement. It tracks cost per
              click, cost per lead, customer acquisition cost, and return on ad
              spend. These metrics are used to optimize creatives, targeting,
              and budget allocation.
            </p>

            <p>
              High-performing campaigns rely on continuous experimentation.
              Creative testing, audience segmentation, and offer optimization
              are essential to scaling results.
            </p>

            <p>
              A strong performance workflow includes: testing angles, testing
              creatives, improving landing pages, and tightening the conversion
              funnel step by step.
            </p>
          </div>
        </div>
      </section>

      {/* ANALYTICS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            Analytics & Measurement
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Marketing without analytics is guesswork. Analytics makes every
              campaign measurable and every improvement intentional.
            </p>

            <p>
              Measurement includes tracking funnels, conversion rates, user
              behavior, and retention. It also includes attribution models
              to understand which channels contribute most to growth.
            </p>

            <p>
              When analytics is implemented correctly, it helps teams identify
              bottlenecks, improve content, optimize ads, and increase overall
              revenue efficiency.
            </p>

            <p>
              A solid analytics setup includes event tracking, conversion goals,
              cohort analysis, and reporting that translates numbers into actions.
            </p>
          </div>
        </div>
      </section>

      {/* CRM & EMAIL */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            CRM, Email & Automation
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              CRM and automation build consistency. Email marketing, customer
              journeys, and personalization systems help businesses maintain
              engagement after acquisition.
            </p>

            <p>
              Automation supports onboarding, retention, upsells, and re-engagement.
              It ensures that users receive relevant messages based on behavior,
              stage, and interest.
            </p>

            <p>
              With the right automation strategy, marketing becomes scalable
              and efficient, improving customer lifetime value over time.
            </p>

            <p>
              Examples include: welcome sequences, abandoned cart flows, product
              education drip campaigns, win-back campaigns, and loyalty programs.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-40">
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-amber-500/70 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]
                     hover:-translate-y-1"
        >
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-amber-400 transition">
            Marketing as a Growth System
          </h2>

          <p className="text-zinc-300 max-w-5xl mx-auto text-center leading-relaxed">
            The most successful marketing teams operate like systems. They
            combine research, brand strategy, content, performance, data, and
            retention into one engine that grows over time. When marketing is
            structured and measured, it becomes predictable, scalable, and
            highly effective.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Marketing;
