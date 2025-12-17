export type PillarId = 'strategy' | 'production' | 'commerce' | 'digital' | 'governance';

export interface Agent {
  id: number;
  name: string;
  pillarId: PillarId;
  role: string;
  goal: string;
  constraints?: string;
  outputFormat: string;
  description: string;
  defaultInputTemplate?: string;
}

export type AgentStatus = 'idle' | 'running' | 'completed' | 'error';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface AgentRuntimeState {
  status: AgentStatus;
  currentTask: string;
  progress: number;
  logs: LogEntry[];
  priority?: TaskPriority;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  agentId: number;
  agentName: string;
  type: 'info' | 'success' | 'error' | 'output';
  message: string;
  details?: string;
}

export interface WorkflowStep {
  agentId: number;
  inputTemplate: string; // Template string where {{previousOutput}} is replaced
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
}

export interface NewsroomContext {
  networkName: string;
  location: string;
  programName: string;
  // Editorial Customization
  styleGuide: string;
  brandVoice: string;
  // Governance & Safety
  guardrails: string;
  humanOversight: 'none' | 'critical' | 'all';
}

export interface WireItem {
  id: string;
  source: 'AP' | 'REUTERS' | 'AFP' | 'SOCIAL' | 'INTERNAL';
  timestamp: string;
  headline: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  body: string;
}

export interface EditorialStory {
  id: string;
  slug: string;
  status: 'new' | 'developing' | 'scripting' | 'production' | 'ready';
  priority: 'A' | 'B' | 'C';
  assignedAgents: number[];
  wireSourceId?: string;
}

export interface ProductionElement {
  id: string;
  type: 'VIDEO' | 'GRAPHIC' | 'AUDIO';
  label: string;
  status: 'ready' | 'processing' | 'missing';
  timecode?: string;
}

export interface RundownItem {
  id: string;
  pageNumber: string;
  slug: string;
  segmentType: 'VOSOT' | 'PKG' | 'RDR' | 'LIVE' | 'INTRO' | 'TEASE';
  estimatedDuration: string; // "0:30"
  actualDuration: string; // "0:28"
  status: 'scripting' | 'review' | 'approved' | 'ready';
  scriptContent: string;
  writer: string;
  elements: ProductionElement[];
}

export interface SocialTrend {
  id: string;
  topic: string;
  volume: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  velocity: 'rising' | 'falling' | 'stable';
}

export interface SocialPost {
  id: string;
  platform: 'TWITTER' | 'INSTAGRAM' | 'TIKTOK' | 'WEB';
  content: string;
  status: 'draft' | 'scheduled' | 'posted';
  scheduledTime?: string;
  engagement?: {
    likes: number;
    shares: number;
    comments: number;
  };
  relatedStoryId?: string;
}

export interface CompetitorStream {
  id: string;
  network: string;
  status: 'live' | 'commercial';
  currentHeadline: string;
  isCoveringOurTopStory: boolean;
}

export interface FlashAlert {
  id: string;
  level: 'info' | 'warning' | 'critical';
  message: string;
  source: string;
  active: boolean;
}

export interface Integration {
  id: string;
  name: string;
  category: 'INGEST' | 'NRCS' | 'PRODUCTION' | 'DISTRIBUTION';
  type: 'RSS' | 'API' | 'MOS' | 'WEBHOOK' | 'PLUGIN';
  status: 'connected' | 'disconnected' | 'error';
  lastSync?: string;
  config: {
    endpoint?: string;
    authType?: string;
    protocol?: string;
  };
}

export type ActiveView = 'dashboard' | 'workflow' | 'editorial' | 'production' | 'social' | 'media_studio' | 'integrations' | 'promo';