import SectionHeader from '../components/SectionHeader';
import { pageMetadata } from '../../src/data/seo';

export const metadata = pageMetadata("Involvement", "Ali Eldaoushy's involvement in AI Safety Collective at Irvine, student organizations, and the AI safety field.", '/involvement');
import FieldContextDeck from '../components/FieldContextDeck';

const FIELD_CONTEXT = [
  {
    "title": "Traditional university AIS group strategy is looking worse",
    "href": "https://forum.effectivealtruism.org/posts/XrKKwQACapDiKhBZZ/traditional-university-ais-group-strategy-is-looking-worse"
  },
  {
    "title": "Orienting to 1 year AGI timelines",
    "href": "https://www.lesswrong.com/posts/biFHYdJnMSCmW9Xou/orienting-to-1-year-agi-timelines"
  },
  {
    "title": "What I want you to do when I tell you to “think about your theory of change more carefully”",
    "href": "https://forum.effectivealtruism.org/posts/JyGrLbcFbouCAPBH4/what-i-want-you-to-do-when-i-tell-you-to-think-about-your"
  },
  {
    "title": "RTFB: California Bills AB 1 and SB 27",
    "href": "https://thezvi.substack.com/p/rtfb-california-bills-ab-1-and-sb"
  },
  {
    "title": "Independent Assessment of Anthropic’s Agent Control and Monitoring Systems",
    "href": "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
  },
  {
    "title": "Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models",
    "href": "https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/"
  },
  {
    "title": "Unexpected goal drift during use of an internal model outside its approved safety case",
    "href": "https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/"
  },
  {
    "title": "A sonnet for another machine: a report of surprising agent behavior in EIM-1",
    "href": "https://openai.com/index/surprising-agent-behavior-in-eim1/"
  },
  {
    "title": "A National Center for Advanced AI Reliability and Security (FAS)",
    "href": "https://fas.org/publication/a-national-center-for-advanced-ai-reliability-and-security/"
  },
  {
    "title": "Scaling up AI (Our World in Data)",
    "href": "https://ourworldindata.org/scaling-up-ai"
  },
  {
    "title": "The Free World Must Prevail",
    "href": "https://situational-awareness.ai/the-free-world-must-prevail/#Whoever_leads_on_superintelligence_will_have_a_decisive_military_advantage"
  },
  {
    "title": "How to pace the US Frontier",
    "href": "https://blog.aifutures.org/p/how-to-pace-the-us-frontier"
  },
  {
    "title": "METR - Independent Assessment of AI R&D Acceleration at Anthropic in October 2026",
    "href": "https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/"
  },
  {
    "title": "AI Governance: Overview and Theoretical Lenses",
    "href": "https://docs.google.com/document/d/18urWknXlA3EJ8NcJdxhU12crlVMQTty_DJ0XEC1Y3LM/edit?usp=sharing"
  },
  {
    "title": "Taking Jaggedness Seriously",
    "href": "https://helentoner.substack.com/p/taking-jaggedness-seriously"
  },
  {
    "title": "International AI Safety Report 2026 - Extended Summary for Policymakers",
    "href": "https://internationalaisafetyreport.org/sites/default/files/2026-02/ai-safety-report-2026-extended-summary-for-policymakers.pdf"
  },
  {
    "title": "Brief independent investigation of agents’ behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident",
    "href": "https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/"
  },
  {
    "title": "The Next Three Phases of AI Politics",
    "href": "https://writing.antonleicht.me/p/the-next-three-phases-of-ai-politics"
  },
  {
    "title": "GPT-6 Astra System Card",
    "href": "https://deploymentsafety.openai.com/gpt-6-astra"
  },
  {
    "title": "Takeoff speeds rule everything around me",
    "href": "https://www.planned-obsolescence.org/p/takeoff-speeds-rule-everything-around"
  },
  {
    "title": "AI 2040: Verification Plan",
    "href": "https://ai-2040.com/supplements/verification-plan"
  },
  {
    "title": "AI Safety Evaluations: An Explainer",
    "href": "https://cset.georgetown.edu/article/ai-safety-evaluations-an-explainer/"
  },
  {
    "title": "When is a capability truly worrying?",
    "href": "https://www.aipolicyperspectives.com/p/when-is-a-capability-truly-worrying"
  },
  {
    "title": "An International Agreement to Prevent the Premature Creation of Artificial Superintelligence",
    "href": "https://techgov.intelligence.org/research/an-international-agreement-to-prevent-the-premature-creation-of-artificial-superintelligence"
  },
  {
    "title": "Superintelligence Strategy",
    "href": "https://www.nationalsecurity.ai/"
  },
  {
    "title": "Research acceleration: The view inside OpenAI",
    "href": "https://openai.com/index/research-acceleration-view-inside-openai/"
  },
  {
    "title": "Policy: An Early Career Guide!",
    "href": "https://www.chinatalk.media/p/policy-an-early-career-guide-revised"
  },
  {
    "title": "Task-Completion Time Horizons of Frontier AI Models",
    "href": "https://metr.org/time-horizons/"
  },
  {
    "title": "When Reporting an AI Security Incident Is Not Mandatory",
    "href": "https://www.lawfaremedia.org/article/when-reporting-an-ai-security-incident-is-not-mandatory"
  },
  {
    "title": "AI 2040: Plan S — Shut It All Down",
    "href": "https://ai-2040.com/?choices=plan-s-root"
  },
  {
    "title": "When AI Builds AI",
    "href": "https://cset.georgetown.edu/wp-content/uploads/CSET-When-AI-Builds-AI.pdf"
  },
  {
    "title": "Strategic Visions in AI Governance: Mapping Pathways to Victory",
    "href": "https://static1.squarespace.com/static/64edf8e7f2b10d716b5ba0e1/t/697ba5166a5f471745732db3/1769710870770/Strategic%2BVisions.pdf"
  },
  {
    "title": "Securing a seat at the table: pathways for advancing the UK’s global leadership in frontier AI governance",
    "href": "https://www.longtermresilience.org/reports/advancing-the-uks-global-leadership-in-frontier-ai-governance/"
  },
  {
    "title": "Distributed vs centralized agents",
    "href": "https://www.mindthefuture.info/p/distributed-vs-centralized-agents"
  },
  {
    "title": "How China Views AI Risks and What to do About Them",
    "href": "https://carnegieendowment.org/russia-eurasia/research/2025/10/how-china-views-ai-risks-and-what-to-do-about-them"
  },
  {
    "title": "Common Elements of Frontier AI Safety Policies",
    "href": "https://metr.org/common-elements"
  },
  {
    "title": "Radical Optionality",
    "href": "https://radical-optionality.ai/"
  },
  {
    "title": "ASI existential risk: reconsidering alignment as a goal",
    "href": "https://michaelnotebook.com/xriskbrief/"
  },
  {
    "title": "AI 2040: Plan A — FAQ",
    "href": "https://ai-2040.com/supplements/faq"
  },
  {
    "title": "AI Governance at the Frontier: Unpacking Foundational Assumptions",
    "href": "https://cset.georgetown.edu/publication/ai-governance-at-the-frontier/"
  },
  {
    "title": "Project Tailwind: Interventions",
    "href": "https://coefficientgiving.org/tailwind/initiatives/?utm_source=bluedot-impact"
  },
  {
    "title": "Become a person who actually does things",
    "href": "https://www.neelnanda.io/blog/become-a-person-who-actually-does-things?utm_source=bluedot-impact"
  },
  {
    "title": "Selective Optimism: A Critique of AI 2040",
    "href": "https://www.mindthefuture.info/p/selective-optimism-a-critique-of?utm_source=bluedot-impact"
  },
  {
    "title": "Plan A’s Problem with Dry Tinder",
    "href": "https://www.lesswrong.com/posts/8iDZnQwmvwuxZo3Wx/plan-a-s-problem-with-dry-tinder?utm_source=bluedot-impact"
  },
  {
    "title": "AI 2040: Comparing Possible Plans",
    "href": "https://ai-2040.com/supplements/comparing-possible-plans?utm_source=bluedot-impact"
  },
  {
    "title": "AI 2040: Capability Scaling Strategy",
    "href": "https://ai-2040.com/supplements/capability-scaling-strategy?utm_source=bluedot-impact"
  },
  {
    "title": "Teaching Claude Why",
    "href": "https://www.anthropic.com/research/teaching-claude-why?utm_source=bluedot-impact"
  },
  {
    "title": "Alignment remains a hard, unsolved problem",
    "href": "https://www.lesswrong.com/posts/epjuxGnSPof3GnMSL/alignment-remains-a-hard-unsolved-problem?utm_source=bluedot-impact"
  },
  {
    "title": "An approach to Technical AGI Safety and Security",
    "href": "https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/evaluating-potential-cybersecurity-threats-of-advanced-ai/An_Approach_to_Technical_AGI_Safety_Apr_2025.pdf?utm_source=bluedot-impact"
  },
  {
    "title": "Building a Defense-in-Depth Biosecurity Strategy for the AI Era",
    "href": "https://www.rand.org/content/dam/rand/pubs/research_reports/RRA4900/RRA4999-1/RAND_RRA4999-1.pdf?utm_source=bluedot-impact"
  },
  {
    "title": "On Civilization-Threatening Bioweapons",
    "href": "https://docs.google.com/document/d/14TUeRD1nEFRBMczLEM3RYJTwX0AhbqkRIMbnr5vDMzk/edit?tab=t.0#heading=h.3h0owwuktuge"
  },
  {
    "title": "Extreme Power Concentration",
    "href": "https://80000hours.org/problem-profiles/extreme-power-concentration/?utm_source=bluedot-impact"
  },
  {
    "title": "Why AI alignment could be hard with deep learning",
    "href": "https://www.cold-takes.com/why-ai-alignment-could-be-hard-with-modern-deep-learning/?utm_source=bluedot-impact"
  },
  {
    "title": "What Failure Looks Like",
    "href": "https://www.alignmentforum.org/posts/HBxe6wdjxK239zajf/what-failure-looks-like?utm_source=bluedot-impact"
  },
  {
    "title": "The Loss of Control Playbook",
    "href": "https://lossofcontrol.ai/?utm_source=bluedot-impact"
  },
  {
    "title": "AI Could Defeat All of Us Combined",
    "href": "https://www.cold-takes.com/ai-could-defeat-all-of-us-combined/?utm_source=bluedot-impact"
  },
  {
    "title": "Synthetic Data Generation for Agentic AI",
    "href": "https://www.nvidia.com/en-us/use-cases/synthetic-data-generation-for-agentic-ai/?ncid=pa-srch-goog-421583&_bt=826484407377&_bk=synthetic%20data%20ai&_bm=p&_bn=g&_bg=199452502213&gad_source=1&gad_campaignid=24176800943&gbraid=0AAAAAD4XAoEegIq8YClWYeNypsercHRnZ&gclid=CjwKCAjwirLWBhBBEiwAlItbErBOJ_tPIMDLbPwib9yodrk3IvEUA2euD5D8S-l5YWlJaZwdmWvzQxoC3dUQAvD_BwE"
  },
  {
    "title": "The Economics of Recursive Self Improvement",
    "href": "https://elasticity.institute/rsi-paper.pdf?utm_source=bluedot-impact"
  },
  {
    "title": "Q2.5 2026 Timeline Update: Uplift and Revenue",
    "href": "https://blog.aifutures.org/p/q25-2026-timelines-update-uplift?utm_source=bluedot-impact"
  },
  {
    "title": "Anthropic measurements for understanding the pace of AI development",
    "href": "https://www.anthropic.com/institute/measuring-pace-of-ai-development?utm_source=bluedot-impact"
  },
  {
    "title": "METR Frontier Risk Report (Feb - March 2026)",
    "href": "https://metr.org/blog/2026-05-19-frontier-risk-report/?utm_source=bluedot-impact"
  },
  {
    "title": "Epoch Benchmarks",
    "href": "https://epoch.ai/benchmarks/search"
  },
  {
    "title": "Epoch Capabilities Index",
    "href": "https://epoch.ai/eci?utm_source=bluedot-impact&view=graph&tab=release-date#overview"
  },
  {
    "title": "Trends in AI",
    "href": "https://epoch.ai/trends?utm_source=bluedot-impact"
  },
  {
    "title": "What a 100 year-old horse teaches us about AI",
    "href": "https://youtu.be/eP1dSWFqKVs?is=gw_fzXd4owfiH7No"
  },
  {
    "title": "What will AI look like by 2030?",
    "href": "https://epoch.ai/publications/what-will-ai-look-like-in-2030?utm_source=bluedot-impact"
  },
  {
    "title": "Could we reach AGI by 2030?",
    "href": "https://80000hours.org/ai/guide/when-will-agi-arrive/"
  },
  {
    "title": "Can AI Scaling Continue Through 2030?",
    "href": "https://epoch.ai/blog/can-ai-scaling-continue-through-2030"
  },
  {
    "title": "The Gentle Singularity",
    "href": "https://blog.samaltman.com/the-gentle-singularity?utm_source=bluedot-impact"
  },
  {
    "title": "Introducing Better Futures",
    "href": "https://www.forethought.org/research/introducing-better-futures?utm_source=bluedot-impact"
  },
  {
    "title": "The Intelligence Age",
    "href": "https://ia.samaltman.com/?utm_source=bluedot-impact"
  },
  {
    "title": "AI 2027",
    "href": "https://ai-2027.com/"
  },
  {
    "title": "The Scramble: Getting in Position to Pace the Frontier",
    "href": "https://blog.peterwildeford.com/p/the-scramble-getting-in-position?utm_source=bluedot-impact"
  },
  {
    "title": "Racing through a minefield: The AI Deployment Problem",
    "href": "https://www.cold-takes.com/racing-through-a-minefield-the-ai-deployment-problem/?utm_source=bluedot-impact"
  },
  {
    "title": "Daniel Selsam - Personal Statement on AI Risk",
    "href": "https://docs.google.com/document/d/1NRSfwBrVGWkBE24zRKOeP_Ksmx8ZRLbIwsF1k8pjDfA/edit?tab=t.0#heading=h.gousluhraia4"
  },
  {
    "title": "An Alien Mind",
    "href": "https://openai.com/index/an-alien-mind/"
  },
  {
    "title": "AI systems could cover up misbehavior",
    "href": "https://metr.org/blog/2026-10-06-ai-systems-could-cover-up-misbehavior/"
  },
  {
    "title": "AI is going to run out of power",
    "href": "https://open.substack.com/pub/transformernews/p/ai-will-run-out-of-power?r=2xf1ok&utm_medium=ios"
  },
  {
    "title": "Why agent swarms could be the next “scaling law”",
    "href": "https://open.substack.com/pub/understandingai/p/why-agent-swarms-could-be-the-next?r=2xf1ok&utm_medium=ios"
  },
  {
    "title": "Prospecting for Gold",
    "href": "https://www.effectivealtruism.org/articles/prospecting-for-gold-owen-cotton-barratt"
  },
  {
    "title": "A “Morally Binding” White House Accord",
    "href": "https://substack.com/inbox/post/218179351?utm_source=email&redirect=app-store-no-desktop&inbox=true&utm_campaign=email-read-in-app&triedRedirect=true"
  },
  {
    "title": "Basics of Rational Discourcse",
    "href": "https://www.lesswrong.com/posts/XPv4sYrKnPzeJASuk/basics-of-rationalist-discourse-1"
  },
  {
    "title": "For Democracy, Against Handoff",
    "href": "https://forum.effectivealtruism.org/posts/Tamg8ud99r3yRYgGg/for-democracy-against-handoff"
  },
  {
    "title": "You Need a Theory of Victory",
    "href": "https://firstscattering.com/p/you-need-a-theory-of-victory"
  },
  {
    "title": "Pacing the Frontier",
    "href": "https://www.pacingthefrontier.com/?utm_source=bluedot-impact"
  },
  {
    "title": "Why are we sprinting off the AI cliff?",
    "href": "https://youtu.be/fjZ90V_JREk?is=qXpRFOWQxM-YFY03"
  },
  {
    "title": "You should, unfortunately, really be worried about Sam Altman",
    "href": "https://youtu.be/_eYTkvZqbnQ?is=W514M_WrMSX0L1KG"
  },
  {
    "title": "If Anyone Builds it, Everyone Dies",
    "href": "https://ifanyonebuildsit.com"
  },
  {
    "title": "The Most Important Century",
    "href": "https://www.cold-takes.com/most-important-century/#Summary"
  },
  {
    "title": "The case for multi-decade AI Timelines",
    "href": "https://epochai.substack.com/p/the-case-for-multi-decade-ai-timelines"
  },
  {
    "title": "Transformers, the Tech behind LLMs",
    "href": "https://www.youtube.com/watch?v=wjZofJX0v4M"
  },
  {
    "title": "So you’re considering AI Safety",
    "href": "https://cdn.discordapp.com/attachments/1549453922345811978/1550216952562061312/So_youre_considering_AI_Safety.pdf?ex=6aad878b&is=6aac360b&hm=0df280e36437ed461bbf68d64f86f71ef6a440db309bbf53552bb1e05e9c3852&"
  },
  {
    "title": "How to get into AI Safety in 3 months",
    "href": "https://80000hours.org/2026/09/how-to-get-into-ai-safety-in-3-months/"
  },
  {
    "title": "If you remember one AI disaster, make it this one",
    "href": "https://youtu.be/r_9wkavYt4Y?is=I8p777Vb8mFSvQay"
  },
  {
    "title": "Intro to Effective Altruism",
    "href": "https://www.effectivealtruism.org/articles/introduction-to-effective-altruism"
  },
  {
    "title": "The Rise and Fall of Agent Civilizations",
    "href": "https://www.dwarkesh.com/p/openai-huggingface"
  },
  {
    "title": "AI 2040",
    "href": "https://ai-2040.com/?choices=plan-a-root"
  },
  {
    "title": "We’re Not Ready for SuperIntelligence (AI 2027)",
    "href": "https://youtu.be/5KVDDfAkRgc?is=S3RPYDpoKJhIeejA"
  }
];

export default function Involvement() {
  return (
    <main>
      <SectionHeader slug="involvement" />
      <article className="entries">
        <section className="entry platform" id="writing" aria-labelledby="writing-heading">
          <h2 className="who" id="writing-heading">Writing</h2>
          <p className="interest-link">
            <a
              href="https://substack.com/home/post/p-230817681"
              target="_blank"
              rel="noopener noreferrer"
            >
              Let Safety Catch Up
            </a>
          </p>
          <p className="interest-link">
            <a
              href="https://alieldaoushy.substack.com/p/how-can-california-steer-the-race?r=2xf1ok&utm_campaign=post-expanded-share&utm_medium=post%20viewer"
              target="_blank"
              rel="noopener noreferrer"
            >
              How Can California Steer the AI Race?
            </a>
          </p>
          <p className="interest-link">
            <a
              href="https://alieldaoushy.substack.com/p/what-should-a-transparency-mandate?r=2xf1ok&utm_campaign=post&utm_medium=web"
              target="_blank"
              rel="noopener noreferrer"
            >
              What Should a Transparency Mandate Actually Require?
            </a>
          </p>
          <p className="interest-link">
            <a
              href="https://substack.com/@alieldaoushy/note/p-225010712"
              target="_blank"
              rel="noopener noreferrer"
            >
              Framing AI Safety
            </a>
          </p>
        </section>

        <details className="entry platform field-context">
          <summary className="group-label">
            <span>
              <span className="who field-context-title">Field Context</span>
              <span className="field-context-description">
                A collection of articles, research, and resources exploring AI safety.
              </span>
            </span>
            <span className="field-context-expand">Click to expand</span>
            <span className="field-context-collapse">Click to collapse</span>
          </summary>
          <FieldContextDeck items={FIELD_CONTEXT} />
        </details>

        <div className="entry platform" id="kairos-action-chapter">
          <h2 className="who">
            Vice President <em>— Irvine For Safe AI</em>
          </h2>
          <p className="when">December 2026 – Present</p>
          <div className="body">
            <ul>
              <li>Mobilize campus advocacy for California AI safety legislation.</li>
              <li>
                Coordinate outreach and create presentations for students and
                other community audiences.
              </li>
              <li>
                Organize and lead in-person meetings with legislators about
                relevant bills.
              </li>
            </ul>
          </div>
        </div>

        <div className="entry platform" id="ai-safety-uci">
          <h2 className="who">
            Executive Board Member (Policy Fellowship Lead) <em>— <a href="https://aisafetyuci.org/team">AI Safety Collective at Irvine</a></em>
          </h2>
          <p className="when">November 2026 – Present</p>
          <div className="body">
            <ul>
              <li>
                Designing and leading an AI policy curriculum that culminates
                in a capstone project where participants draft a comprehensive
                AI safety bill.
              </li>
              <li>Coordinate outreach and run club social media.</li>
              <li>
                Attend club meetings to discuss and keep up with the latest AI
                news, research, and writing in the field
              </li>
              <li>
                Network with members and the broader AI safety community
              </li>
            </ul>
          </div>
        </div>

        <div className="entry platform" id="triathlon-club">
          <h2 className="who">
            Competitive Member <em>— Triathlon Club at UCI</em>
          </h2>
          <p className="when">September 2026 – Present</p>
          <div className="body">
            <ul>
              <li>
                Train weekly with the team across swim, bike, and run sessions
              </li>
              <li>
                Compete in collegiate and local triathlons throughout the
                quarter
              </li>
              <li>
                Build endurance, discipline, and consistency alongside a
                supportive team community
              </li>
            </ul>
          </div>
        </div>

        <div className="entry platform" id="sigma-pi">
          <h2 className="who">
            Alumni Network &amp; Scholarship Chairman{' '}
            <em>— Sigma Pi Fraternity</em>
          </h2>
          <p className="when">January 2025 – September 2026</p>
          <div className="body">
            <ul>
              <li>
                Coordinate meetings and develop strategies to improve chapter
                performance in the job market, academia, and other areas
              </li>
              <li>
                Collaborate with members and alumni to organize events and
                other chapter activities
              </li>
              <li>
                Launch mentorship and support initiatives that connect members
                with alumni for academic and professional guidance
              </li>
              <li>
                Lead professional development workshops on resumes,
                interviewing, and networking
              </li>
              <li>
                Manage scholarship programs and help members find and apply for
                academic funding opportunities
              </li>
            </ul>
          </div>
        </div>

        <div className="entry platform" id="giving-what-we-can">
          <h2 className="who">
            10% Pledge #11840 <em>— Giving What We Can</em>
          </h2>
          <p className="when">November 2026 – Present</p>
          <div className="body">
            <ul>
              <li>
                Committed to donating 10% of lifetime income to charitable
                organizations
              </li>
            </ul>
          </div>
        </div>

      </article>
    </main>
  );
}
