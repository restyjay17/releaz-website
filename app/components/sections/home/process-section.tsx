import Image from "next/image";
import ScrollReveal from "../../scroll-reveal";

const processSteps = [
    {
        number: "01",
        label: "Discover",
        title: "Start with the real problem.",
        description: "We learn about your business, current processes, existing tools, and the work you want to improve.",
        image: "/images/process-discover.png",
        imageAlt: "Business discovery and problem identification illustration",
    },
    {
        number: "02",
        label: "Plan",
        title: "Understand how everything fits together.",
        description: "We identify the steps, systems, information, dependencies, and human decisions involved in the process.",
        image: "/images/process-plan.png",
        imageAlt: "Connected systems and workflow planning illustration",
    },
    {
        number: "03",
        label: "Architect",
        title: "Choose the right approach.",
        description: "We define a practical solution based on your requirements, existing tools, priorities, and constraints.",
        image: "/images/process-architect.png",
        imageAlt: "Business solution architecture illustration",
    },
    {
        number: "04",
        label: "Develop",
        title: "Choose the right approach.",
        description: "We define a practical solution based on your requirements, existing tools, priorities, and constraints.",
        image: "/images/process-develop.png",
        imageAlt: "Software development and implementation illustration",
    },
    {
        number: "05",
        label: "Deploy",
        title: "Connect it to your real operations.",
        description: "We configure the solution, validate its behavior, and prepare it for use in the intended business environment.",
        image: "/images/process-deploy.png",
        imageAlt: "Business system deployment illustration",
    },
    {
        number: "06",
        label: "Optimize",
        title: "Keep the system useful as you grow.",
        description: "Where ongoing management is agreed, we monitor, troubleshoot, and improve the solution as your needs change.",
        image: "/images/process-optimize.png",
        imageAlt: "System optimization and ongoing improvement illustration",
    },
];

function ProcessStep({
    step,
}: {
    step: (typeof processSteps)[number];
}) {
    return (
        <article
            className={`process-reveal process-delay-${step.number} flex min-w-0 items-center gap-4 sm:gap-5`}
        >
            {/* Illustration */}
            <div className="process-reveal-image relative h-[90px] w-[90px] shrink-0 sm:h-[105px] sm:w-[105px]">
                <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    sizes="105px"
                    className="object-contain"
                />
            </div>

            {/* Step information */}
            <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#398FFF] to-[#1764ED] font-heading text-[12px] font-bold text-white shadow-[0_0_12px_rgba(48,130,255,0.25)]">
                        {step.number}
                    </span>

                    <span className="font-technical text-[9px] font-medium uppercase tracking-[0.08em] text-[#0351b5] sm:text-[#438FFF]">
                        {step.label}
                    </span>
                </div>

                <h3 className="mt-1.5 max-w-[230px] font-heading text-[12px] leading-[1.3] font-bold text-white sm:text-[13px]">
                    {step.title}
                </h3>

                <p className="mt-1 max-w-[255px] font-body text-[10px] leading-[1.45] text-[#E1E8F7] sm:text-[#8492B0] sm:text-[11px]">
                    {step.description}
                </p>
            </div>
        </article>
    );
}

export default function ProcessSection() {
    return (
        <section
            id="process"
            className="relative isolate overflow-hidden text-white"
        >
            <ScrollReveal />

            <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-16 sm:px-8 sm:py-20 md lg:px-12 lg:pt-16 lg:pb-20 mt-0 sm:mt-32 lg:mt-24">

                {/* Section introduction */}
                <div className="mx-auto max-w-[720px] text-center">
                    <p className="process-reveal process-delay-01 mb-2 font-technical text-[10px] font-medium uppercase tracking-[0.08em] text-[#0351b5] sm:text-[#d9d9d9]">
                        From Business Problem to Working System
                    </p>

                    <h2 className="process-reveal process-delay-02 font-heading text-[28px] leading-[1.2] font-bold tracking-[-0.04em] text-white sm:text-[36px]">
                        A clear process. A solution built
                        <br className="hidden sm:block" />
                        around{" "}
                        <span className="bg-gradient-to-r from-[#347EFF] to-[#7654F5] bg-clip-text text-transparent">
                            your business
                        </span>
                    </h2>

                    <p className="process-reveal process-delay-03 mx-auto mt-4 max-w-[650px] font-body text-[12px] leading-[1.6] text-[#E1E8F7] sm:text-[13px]">
                        You don’t need to arrive with a technical specification or know
                        exactly which technology to use. We start by understanding what
                        you’re trying to improve, then work through the right solution
                        with you.
                    </p>
                </div>

                {/* Six process steps */}
                <div className="mx-auto mt-12 grid max-w-[1000px] grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:mt-14 lg:gap-x-16 lg:gap-y-14">
                    {processSteps.map((step) => (
                        <ProcessStep key={step.number} step={step} />
                    ))}
                </div>
            </div>
        </section>
    );
}
