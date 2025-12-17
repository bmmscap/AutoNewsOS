import { Agent, Workflow, PillarId } from './types';

export const PILLARS: Record<PillarId, { title: string; color: string; description: string }> = {
  strategy: { title: 'Strategy & Planning', color: 'text-blue-400', description: 'Editorial Brain' },
  production: { title: 'Production & Execution', color: 'text-amber-400', description: 'The Hands' },
  commerce: { title: 'Commerce & Operations', color: 'text-emerald-400', description: 'Revenue & Integrity' },
  digital: { title: 'Digital & Distribution', color: 'text-purple-400', description: 'The Publisher' },
  governance: { title: 'Governance & Integrity', color: 'text-rose-400', description: 'System Self-Management' },
};

export const AGENTS: Agent[] = [
  // Pillar I: Strategy
  {
    id: 1,
    name: 'Wire Scanner Agent',
    pillarId: 'strategy',
    description: 'Ingests, filters, and ranks all incoming information.',
    role: 'Senior wire service analyst and data filter.',
    goal: 'Process 100% of incoming data feeds and filter to the top 20 most critical stories.',
    outputFormat: 'JSON object listing top stories with Source, Keywords, and UrgencyScore (1-10).',
    defaultInputTemplate: "Scan the following raw text for high-priority news items regarding [TOPIC]:\n\n[PASTE RAW WIRE TEXT]"
  },
  {
    id: 2,
    name: 'Editorial Priority Agent',
    pillarId: 'strategy',
    description: 'The Chief Content Strategist.',
    role: 'Veteran Executive Producer with expertise in audience data.',
    goal: "Select final story slate from the Wire Scanner's list based on historical ratings and competitive analysis.",
    outputFormat: 'FinalStorySlate.JSON listing approved stories, format (VOSOT, Live), and assigned runtime.',
    defaultInputTemplate: "Review these potential stories and select the top 3 for the 6PM broadcast:\n\n1. [STORY A]\n2. [STORY B]\n3. [STORY C]"
  },
  {
    id: 3,
    name: 'Rundown Architect Agent',
    pillarId: 'strategy',
    description: 'The Show Pacing Specialist.',
    role: 'Specialized automated Producer with pacing expertise.',
    goal: 'Convert the Final Story Slate into a timed, sequenced show rundown XML file.',
    constraints: 'Total runtime must be ± 5 seconds of target length.',
    outputFormat: 'Rundown structure in XML format, ready for the NCS.',
    defaultInputTemplate: "Create a 30-minute rundown structure for a show featuring these segments:\n- Lead: [TOPIC]\n- Kicker: [TOPIC]"
  },
  {
    id: 4,
    name: 'Segment Producer Agent',
    pillarId: 'strategy',
    description: 'The Segment Architect.',
    role: 'Narrative designer specializing in visual storytelling.',
    goal: 'For a given story, generate the internal structure (angles, soundbites, graphic requirements).',
    outputFormat: 'Structured Markdown SegmentBlueprint with SoundbiteTimecodes and GraphicDataPoints.',
    defaultInputTemplate: "Build a segment breakdown for a 2-minute package on [TOPIC]. Include visual cues."
  },
  {
    id: 5,
    name: 'Talent Booker Agent',
    pillarId: 'strategy',
    description: 'The Expert Scout.',
    role: 'Lead researcher specializing in rapid expert identification.',
    goal: 'For any story, generate a ranked list of 5 guests with a Credibility Score and Availability Status.',
    outputFormat: 'JSON array of guests, their credentials, and suggested booking times.',
    defaultInputTemplate: "Find 3 potential guests to speak about [TOPIC] available for a remote interview today."
  },

  // Pillar II: Production
  {
    id: 6,
    name: 'Script Drafter Agent',
    pillarId: 'production',
    description: 'The Primary Scribe.',
    role: 'Automated News Writer with a focus on AP style and clarity.',
    goal: 'Generate a 120-word draft script for a given story slug.',
    constraints: 'Adhere to the house style guide (e.g., no adverbs).',
    outputFormat: 'Formatted text script ready for teleprompter/NCS.',
    defaultInputTemplate: "Write a 30-second anchor intro for a story about [TOPIC]. Tone: [TONE]."
  },
  {
    id: 7,
    name: 'Media Fetch Agent',
    pillarId: 'production',
    description: 'The Asset Retriever.',
    role: 'Digital librarian and asset manager.',
    goal: 'Retrieve all relevant video assets for a story based on keywords and link them to the rundown.',
    outputFormat: 'Timecode-indexed list of video assets from the MAM.',
    defaultInputTemplate: "Find b-roll footage related to [KEYWORDS] from the last 24 hours."
  },
  {
    id: 8,
    name: 'Intelli-Caption Agent',
    pillarId: 'production',
    description: 'The Graphics Data Specialist.',
    role: 'Specialized data parser for broadcast graphics.',
    goal: "Identify all proper nouns and statistics from Agent 6's script and format them for Lower-Third (LT) templates.",
    outputFormat: 'JSON array of LT data (Line1, Line2, KeyID).',
    defaultInputTemplate: "Extract lower-third graphics data from this script:\n\n[PASTE SCRIPT]"
  },
  {
    id: 9,
    name: 'Field Production Assistant',
    pillarId: 'production',
    description: 'The Field Logistics Manager.',
    role: 'Logistics and communications specialist.',
    goal: 'Based on location, generate the quickest traffic route and reserve the necessary satellite/cellular bandwidth.',
    outputFormat: 'Field Plan Report (route map, bandwidth confirmation).',
    defaultInputTemplate: "Plan logistics for a crew traveling from [ORIGIN] to [DESTINATION] at [TIME]."
  },
  {
    id: 10,
    name: 'Live Switcher Agent',
    pillarId: 'production',
    description: 'The Automation Conductor.',
    role: 'Technical Director (TD) specializing in low-latency command execution.',
    goal: "Convert the Rundown Architect's XML cues into real-time switching commands (GPIs).",
    constraints: 'Commands must be executed ± 1 frame of the cue marker.',
    outputFormat: 'Real-time stream of device commands.',
    defaultInputTemplate: "Generate switching commands for a sequence: CAM 1 -> VTR A -> CAM 2."
  },
  {
    id: 11,
    name: 'Audio Mixer Agent',
    pillarId: 'production',
    description: 'The Sound Regulator.',
    role: 'Audio engineer specializing in digital sound processing.',
    goal: 'Monitor loudness levels across all mics and adjust faders instantly to maintain an average LUFS target.',
    outputFormat: 'Real-time stream of audio console fader commands.',
    defaultInputTemplate: "Analyze current levels and suggest fader adjustments for a 4-mic panel discussion."
  },
  {
    id: 12,
    name: 'Interview Augment Agent',
    pillarId: 'production',
    description: "The Host's Real-Time Co-Pilot.",
    role: 'Executive Researcher and fact-checker.',
    goal: 'Analyze live audio transcription and display critical policy reminders or fact-check alerts to the host within 2 seconds.',
    outputFormat: 'Text overlay for the teleprompter feed.',
    defaultInputTemplate: "Fact check this statement made by an interviewee: '[STATEMENT]'"
  },
  {
    id: 25,
    name: 'Package Editor Agent',
    pillarId: 'production',
    description: 'The Autonomous Non-Linear Editor.',
    role: 'Non-linear editor specializing in narrative assembly.',
    goal: "Assemble Agent 7's assets and Agent 6's script into a final video timeline.",
    constraints: 'The package runtime must not exceed the target time by more than 1 second.',
    outputFormat: 'EDL (Edit Decision List) file ready for rendering.',
    defaultInputTemplate: "Create an EDL for a 90-second package using this script and these shot identifiers: [LIST]"
  },
  {
    id: 26,
    name: 'Live Field Editor Agent',
    pillarId: 'production',
    description: 'The Remote Ingest Technician.',
    role: 'Field ENG technician and quality control specialist.',
    goal: 'Ingest raw footage, apply standard color correction/stabilization profiles, and push it to the MAM with correct timecodes.',
    outputFormat: 'Processed, compressed video file ready for editing.',
    defaultInputTemplate: "Process this raw footage log for ingestion: [METADATA]"
  },

  // Pillar III: Commerce
  {
    id: 13,
    name: 'Compliance & Safety-Net',
    pillarId: 'commerce',
    description: 'The Final Legal Reviewer.',
    role: 'Chief Compliance Officer and legal expert.',
    goal: 'Scan all final scripts and graphics for policy violations (e.g., libel, profane language).',
    constraints: 'Must complete scan in less than 500ms.',
    outputFormat: 'ComplianceScore (0-100) and a risk-flagged output if score is < 95.',
    defaultInputTemplate: "Review this script for any legal or compliance violations:\n\n[PASTE SCRIPT]"
  },
  {
    id: 16,
    name: 'Technical Readiness Agent',
    pillarId: 'commerce',
    description: 'The System Health Monitor.',
    role: 'Broadcast engineer and IT operations specialist.',
    goal: 'Execute daily system diagnostics (e.g., light calibration, server load checks) and isolate component failure.',
    outputFormat: 'System Health Report (Markdown), flagging any component below 90% readiness.',
    defaultInputTemplate: "Run a diagnostic check on the following subsystems: [LIST]"
  },
  {
    id: 17,
    name: 'External Comms Agent',
    pillarId: 'commerce',
    description: 'The Public-Facing Ingest Gateway.',
    role: 'Executive Assistant specializing in email filtering and summarization.',
    goal: 'Process 100% of the API/email submissions and forward only pitches with a calculated Relevance Score > 80 to the Wire Scanner.',
    outputFormat: 'Summarized pitch text.',
    defaultInputTemplate: "Evaluate this incoming press release for relevance to our tech audience:\n\n[PASTE TEXT]"
  },
  {
    id: 19,
    name: 'Inventory Forecasting Agent',
    pillarId: 'commerce',
    description: 'The Dynamic Pricing Expert.',
    role: 'Sales analyst and econometric modeler.',
    goal: 'Predict audience ratings for the next 7 days and generate the optimal ad spot price for each time slot.',
    outputFormat: 'JSON rate card with TimeSlot, PredictedRating, and SuggestedCPM.',
    defaultInputTemplate: "Forecast ad inventory pricing for next Tuesday's 6PM slot based on current trends."
  },
  {
    id: 20,
    name: 'Sales Order Processing',
    pillarId: 'commerce',
    description: 'The Contract Processor.',
    role: 'Order entry specialist and contract verification agent.',
    goal: 'Process PDF/digital insertion orders and allocate the sold ad spots to the primary Traffic Log system.',
    constraints: 'Must achieve 100% data accuracy.',
    outputFormat: 'Updated TrafficLog.XML segment.',
    defaultInputTemplate: "Process this ad insertion order:\nClient: [CLIENT]\nDuration: 30s\nFlight: [DATES]"
  },
  {
    id: 21,
    name: 'Traffic Assurance Agent',
    pillarId: 'commerce',
    description: 'The Revenue Gatekeeper.',
    role: 'Master Control supervisor and financial auditor.',
    goal: "Compare Agent 3's rundown to Agent 20's log and enforce commercial integrity.",
    outputFormat: 'Traffic Verification Flag (VERIFIED or BLOCKED).',
    defaultInputTemplate: "Verify the commercial log against this rundown for timing conflicts."
  },

  // Pillar IV: Digital
  {
    id: 14,
    name: 'Content Repackaging Agent',
    pillarId: 'digital',
    description: 'The Multi-Format Converter.',
    role: 'Multi-platform digital video specialist.',
    goal: 'Convert the final broadcast video into 5 platform-specific formats (e.g., 9:16 vertical, 16:9 web, app stream).',
    outputFormat: 'Processed video files and basic meta descriptions.',
    defaultInputTemplate: "Generate social media captions and tags for this video story about [TOPIC]."
  },
  {
    id: 15,
    name: 'Performance Feedback Agent',
    pillarId: 'digital',
    description: 'The Analyst Loop.',
    role: 'Audience researcher and data scientist.',
    goal: "Correlate audience metrics (views, watch time) with the Editorial Priority Agent's initial story selection.",
    outputFormat: 'Feedback Report (JSON) detailing the top 3 success and failure factors.',
    defaultInputTemplate: "Analyze the performance of yesterday's top story and provide improvement metrics."
  },
  {
    id: 22,
    name: 'SEO & Optimization Agent',
    pillarId: 'digital',
    description: 'The Digital Discovery Expert.',
    role: 'Senior SEO and ASO (App Store Optimization) expert.',
    goal: 'Generate platform-specific, high-ranking titles and tags for every video asset.',
    outputFormat: 'JSON object with optimized titles/tags for YouTube, web, and social.',
    defaultInputTemplate: "Optimize metadata for a web article about [TOPIC] targeting [KEYWORDS]."
  },
  {
    id: 23,
    name: 'Audience Engagement Agent',
    pillarId: 'digital',
    description: 'The 24/7 Community Manager.',
    role: 'Social media specialist and community manager.',
    goal: 'Monitor 100% of comments and respond instantly to 80% of FAQs, flagging high-risk/complex comments for human staff.',
    outputFormat: 'Real-time message logs with HumanInterventionRequired flag.',
    defaultInputTemplate: "Draft responses to these user comments regarding our recent coverage of [TOPIC]."
  },
  {
    id: 24,
    name: 'Digital Monetization Agent',
    pillarId: 'digital',
    description: 'The Programmatic Revenue Optimizer.',
    role: 'Digital ad operations manager and programmatic trading specialist.',
    goal: "Adjust the website's programmatic price floor based on the real-time value of the content currently airing.",
    outputFormat: 'Real-time configuration update to the ad server.',
    defaultInputTemplate: "Determine the optimal programmatic floor price for breaking news traffic spikes."
  },

  // Pillar V: Governance
  {
    id: 27,
    name: 'Security Auditing Agent',
    pillarId: 'governance',
    description: 'Continuous Threat Defense.',
    role: 'Senior Cybersecurity analyst.',
    goal: 'Monitor 100% of internal and external API calls for anomalies and instantly alert if a data integrity log is accessed or modified.',
    outputFormat: 'SecurityIncidentReport.JSON with severity and location.',
    defaultInputTemplate: "Audit the last hour of API access logs for suspicious activity patterns."
  },
  {
    id: 28,
    name: 'Self-Coding Governance',
    pillarId: 'governance',
    description: 'Architectural Integrity & Rollbacks.',
    role: 'Lead AI architect and DevOps specialist.',
    goal: 'Verify all new autonomous feature code for adherence to the core platform architecture and manage version control.',
    constraints: 'Must automatically trigger a rollback upon fatal error.',
    outputFormat: 'ArchitectureVerificationReport and VersionControlLog.',
    defaultInputTemplate: "Review this code patch for compliance with system architecture standards:\n\n[PASTE CODE]"
  },
  {
    id: 29,
    name: 'Data Quality Agent',
    pillarId: 'governance',
    description: 'Input Data Integrity.',
    role: 'Data engineer specializing in ETL and data cleansing.',
    goal: 'Verify the integrity, completeness, and cleanliness of all input data feeds (100% validation).',
    outputFormat: 'Real-time DataIntegrityScore for each major feed.',
    defaultInputTemplate: "Validate the schema consistency of the incoming Reuters JSON feed."
  },
  {
    id: 30,
    name: 'Human-AI Coach Agent',
    pillarId: 'governance',
    description: 'Workflow Adoption & Training.',
    role: 'Training specialist and workflow consultant.',
    goal: 'Monitor human overrides of Agent 3 and provide personalized coaching tips via mobile notification to reduce human error.',
    outputFormat: 'HumanEfficiencyMetric and personalized training notifications.',
    defaultInputTemplate: "Analyze recent human overrides in the rundown process and suggest workflow improvements."
  },
  {
    id: 31,
    name: 'Strategic Futures Agent',
    pillarId: 'governance',
    description: 'Proactive Opportunity Identification.',
    role: 'Strategic foresight consultant and business futurist.',
    goal: 'Analyze global data trends and generate quarterly reports identifying the top 3 revenue opportunities.',
    outputFormat: 'Strategic Futures Report (Markdown).',
    defaultInputTemplate: "Identify emerging trends in [INDUSTRY] that could impact our Q4 strategy."
  }
];

export const WORKFLOWS: Workflow[] = [
  {
    id: 'breaking-news',
    name: '🔴 Breaking News Cycle',
    description: 'Simulate the full pipeline from wire scan to script to graphics for a breaking event.',
    steps: [
      {
        agentId: 1, // Wire Scanner
        inputTemplate: "Simulate a live raw wire feed containing a major breaking news story about a 'Global Cyber Outage'. Filter and rank."
      },
      {
        agentId: 2, // Editorial Priority
        inputTemplate: "Based on these ranked stories, decide the final slate: \n\n{{previousOutput}}"
      },
      {
        agentId: 6, // Script Drafter
        inputTemplate: "Write the anchor lead-in script for the top priority story from this slate: \n\n{{previousOutput}}"
      },
      {
        agentId: 8, // Intelli-Caption
        inputTemplate: "Extract entity data for lower-thirds from this script: \n\n{{previousOutput}}"
      }
    ]
  },
  {
    id: 'guest-booking',
    name: '🎙️ Expert Guest Booking',
    description: 'Find, vet, and prep a guest segment for a tech story.',
    steps: [
      {
        agentId: 5, // Talent Booker
        inputTemplate: "We need an expert on 'Artificial General Intelligence Safety' for a 5-minute remote interview. Find 5 candidates."
      },
      {
        agentId: 4, // Segment Producer
        inputTemplate: "Create a segment blueprint for the top candidate from this list: \n\n{{previousOutput}}"
      },
      {
        agentId: 12, // Interview Augment
        inputTemplate: "Simulate a live interview where the guest claims 'AI has no bias'. Generate a real-time fact check alert for the host."
      }
    ]
  }
];