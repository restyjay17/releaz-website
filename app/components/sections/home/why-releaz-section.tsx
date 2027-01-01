import Image from "next/image";
import ScrollReveal from "../../scroll-reveal";

const values = [
    {
        title: "Business-first technology",
        description: "We start with your goals and workflows, then determine which technologies are appropriate.",
        image: "/images/why-business-first.png",
        imageAlt: "Business strategy and technology illustration",
    },
    {
        title: "Practical AI",
        description: "We look for meaningful uses of AI rather than adding it simply because it's available.",
        image: "/images/why-practical-ai.png",
        imageAlt: "Practical AI technology illustration",
    },
    {
        title: "Connected Systems",
        description: "We consider how websites, workflows, software, and information can work together as one coordinated environment.",
        image: "/images/why-connected-systems.png",
        imageAlt: "Connected business systems illustration",
    },
    {
        title: "Built to evolve",
        description: "We aim for solutions that can be understood, maintained, and adapted as business requirements change.",
        image: "/images/why-built-to-evolve.png",
        imageAlt: "Scalable and evolving technology systems illustration",
    },
];

function ValueCard({
    item,
    index,
}: {
    item: (typeof values)[number];
    index: number;
}) {
    return (
        <article
            className={`why-reveal why-delay-${index + 1} flex min-h-[125px] items-center gap-4 rounded-xl border border-[#E1EBFC] bg-[#DFEAFF]/90 p-3 sm:min-h-[135px] sm:gap-5 sm:p-4`}
        >
            {/* Illustration */}
            <div className="relative h-[82px] w-[90px] shrink-0 sm:h-[95px] sm:w-[100px]">
                <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="100px"
                    className="object-contain"
                />
            </div>

            {/* Vertical separator */}
            <div className="h-[72px] w-px shrink-0 bg-[#4386E9]" />

            {/* Text */}
            <div className="min-w-0">
                <h3 className="font-heading text-[13px] leading-tight font-bold tracking-[-0.02em] text-[#102044] sm:text-[15px]">
                    {item.title}
                </h3>

                <p className="mt-2 font-body text-[10px] leading-[1.5] text-[#526783] sm:text-[11px]">
                    {item.description}
                </p>
            </div>
        </article>
    );
}

export default function WhyReleazSection() {
    return (
        <section
            id="why-releaz"
            className="why-releaz-background relative isolate overflow-hidden"
        >
            <ScrollReveal />

            {/* Flipped background */}
            <div className="absolute inset-0 -z-10 bg-[url('/images/problem-background.png')] bg-cover bg-[position:center_70%] bg-no-repeat scale-y-[-1] md:top-[-5px]"></div>

            <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-9 lg:pb-40 lg:pt-40">

                {/* Introduction and main illustration */}
                <div className="relative grid grid-cols-1 items-center gap-5 lg:min-h-[300px] lg:grid-cols-[1fr_1.05fr]">

                    {/* Introduction */}
                    <div className="relative z-10 max-w-[480px]">
                        <p className="why-reveal why-delay-1 mb-3 font-technical text-[10px] font-medium uppercase tracking-wide text-brand">
                            Why Releaz
                        </p>

                        <h2 className="why-reveal why-delay-2 font-heading text-[32px] leading-[1.15] font-bold tracking-[-0.045em] text-white sm:text-[38px] lg:text-[34px] xl:text-[38px]">
                            Technology should fit your business.{" "}
                            <span className="bg-gradient-to-r from-[#7650F4] to-[#347EFF] bg-clip-text text-transparent">
                                Not the other way around.
                            </span>
                        </h2>

                        <p className="why-reveal why-delay-3 mt-4 max-w-[420px] font-body text-[12px] leading-[1.6] text-[#cbd3e5] sm:text-[13px]">
                            The right solution isn’t necessarily the most complicated one.
                            It is the one that fits your process, works with your tools, and
                            addresses a problem worth solving.
                        </p>
                    </div>

                    {/* Main illustration */}
                    <div className="why-reveal-image relative mx-auto h-[270px] w-full max-w-[540px] lg:h-[310px] lg:max-w-none">
                        <Image
                            src="/images/why-releaz-main.png"
                            alt="Connected business technology illustration featuring analytics, team collaboration, automation, and security"
                            fill
                            sizes="(max-width: 768px) 100vw, 55vw"
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* Four value cards */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-6">
                    {values.map((item, index) => (
                        <ValueCard
                            key={item.title}
                            item={item}
                            index={index}
                        />
                    ))}
                </div>

                {/* Closing statement */}
                <div className="why-reveal mt-5 flex min-h-[58px] items-center gap-4 rounded-lg border border-[#DDE9FC] bg-[#DFEAFF]/90 px-4 py-3 sm:px-6">
                    {/* Decorative brand mark */}
                    <div className="flex shrink-0 items-center gap-1">
                        <span className="h-5 w-2.5 -skew-x-12 rounded-[2px] bg-[#1677FF]" />
                        <span className="h-5 w-2.5 -skew-x-12 rounded-[2px] bg-[#7650F4]" />
                    </div>

                    <div className="h-7 w-px shrink-0 bg-[#4386E9]" />

                    <p className="font-heading text-[12px] leading-snug font-bold tracking-[-0.02em] text-[#101D3C] sm:text-[15px]">
                        Make the routine simpler. Keep your attention on what matters.
                    </p>
                </div>
            </div>
        </section>
    );
}
