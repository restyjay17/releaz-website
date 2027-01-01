import Image from "next/image";
import ScrollReveal from "../../scroll-reveal";

const problems = [
    {
        title: "Disconnected Tools",
        description: (
            <>
                Moving information
                <br />
                between systems manually
            </>
        ),
        icon: "link",
    },
    {
        title: "Repetitive Tasks",
        description: (
            <>
                Entering data, organizing
                <br />
                requests, or updating records
            </>
        ),
        icon: "clock",
    },
    {
        title: "Manual Follow-ups",
        description: (
            <>
                Keeping track of inquiries,
                <br />
                pending tasks, and next steps
            </>
        ),
        icon: "users",
    },
    {
        title: "Growing Digital Needs",
        description: (
            <>
                Websites and business tools that
                <br />
                no longer fit the way you work
            </>
        ),
        icon: "code",
    },
];

function ProblemIcon({ name }: { name: string }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };

    return (
        <svg
            viewBox="0 0 32 32"
            className="size-8"
            aria-hidden="true"
            {...common}
        >
            {name === "link" && (
                <>
                    <path d="m12.5 19.5-2 2a5 5 0 0 1-7-7l5-5a5 5 0 0 1 7 0" />
                    <path d="m19.5 12.5 2-2a5 5 0 0 1 7 7l-5 5a5 5 0 0 1-7 0" />
                    <path d="m11 21 10-10" />
                </>
            )}

            {name === "clock" && (
                <>
                    <circle cx="16" cy="16" r="12" />
                    <path d="M16 9v7l5 3" />
                </>
            )}

            {name === "users" && (
                <>
                    <path d="M21 27v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2" />
                    <circle cx="12.5" cy="11" r="5" />
                    <path d="M23 20a5 5 0 0 1 5 5v2" />
                    <path d="M21 6.5a5 5 0 0 1 0 9.5" />
                </>
            )}

            {name === "code" && (
                <>
                    <path d="m11 9-7 7 7 7" />
                    <path d="m21 9 7 7-7 7" />
                    <path d="m18 6-4 20" />
                </>
            )}
        </svg>
    );
}

export default function ProblemSection() {
    return (
        <section
            id="challenges"
            className="problem-background relative isolate overflow-hidden text-white"
        >
            <ScrollReveal />

            <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-16 sm:px-8 sm:pb-20 md:px-10 lg:px-9 lg:pb-20 lg:pt-48">

                <div className="relative grid min-h-0 grid-cols-1 lg:min-h-[440px] lg:grid-cols-[0.95fr_1.05fr]">

                    {/* Introduction */}
                    <div className="relative z-20 max-w-[470px] problem-reveal">

                        <p className="mb-4 font-technical text-[12px] font-medium uppercase tracking-wide text-[#0351b5]">
                            When business gets complex
                        </p>

                        <h2 className="font-heading text-[34px] leading-[1.15] font-bold tracking-[-0.045em] text-white sm:text-[42px] lg:text-[40px] xl:text-[42px]">
                            Your tools should work together, not create more work.
                        </h2>

                        <p className="mt-6 max-w-[390px] font-body text-[13px] leading-[1.65] text-[#E1E8F7] sm:text-sm">
                            As your business grows, everyday processes can become harder to
                            manage. Information gets spread across different tools, routine
                            tasks take up valuable time, and some workflows still depend on
                            manual steps.
                        </p>

                        <div className="mt-6 h-[5px] w-12 rounded-full bg-gradient-to-r from-[#1685FF] to-[#7955FF]" />
                    </div>

                    {/* Illustration */}
                    <div className="relative mt-8 min-h-[260px] w-full sm:min-h-[320px] md:min-h-[360px] lg:absolute lg:inset-y-[-30px] lg:right-[-2%] lg:mt-0 lg:h-[510px] lg:w-[58%] lg:min-h-0 xl:w-[68%] problem-reveal-image">
                        <Image
                            src="/images/business-workflow-challenges.png"
                            alt="Connected business workflows with documents, applications, cloud systems, and task management"
                            fill
                            sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 65vw, 800px"
                            className="object-contain object-center lg:object-right"
                        />
                    </div>
                </div>

                {/* Business challenges */}
                <div className="mt-10 lg:mt-0">

                    <p className="mb-7 font-technical text-[10px] font-medium uppercase tracking-wide text-[#3C91FF] problem-reveal">
                        Where could things work more smoothly?
                    </p>

                    <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:gap-x-8 lg:grid-cols-4 lg:gap-6">

                        {problems.map((problem, index) => (
                            <div
                                key={problem.title}
                                className={`problem-reveal problem-card-${index + 1} flex min-w-0 flex-col items-start`}
                            >
                                <div className="mb-4 text-[#35D5FF]">
                                    <ProblemIcon name={problem.icon} />
                                </div>

                                <h3 className="font-heading text-[13px] font-semibold text-white sm:text-sm">
                                    {problem.title}
                                </h3>

                                <p className="mt-1 max-w-[230px] font-body text-[11px] leading-[1.55] text-[#D0D8EA] sm:text-xs">
                                    {problem.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </section>
    );
}
