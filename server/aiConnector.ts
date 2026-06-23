/**
 * AI Connector Hub - Unified interface for 9 AI research tools
 * 
 * Tools with direct API:
 * - Claude (Anthropic API)
 * - ChatGPT (OpenAI API)
 * - Gemini (Google AI API)
 * - Perplexity (Perplexity API)
 * 
 * Tools via built-in LLM proxy (simulated with specialized prompts):
 * - Elicit (systematic review)
 * - Paperpal (academic editing)
 * - Consensus (evidence synthesis)
 * - SciSpace (paper analysis)
 * - ResearchRabbit (literature discovery)
 */

import { invokeLLM } from "./_core/llm";

export type AIToolName = 
  | "claude" | "chatgpt" | "gemini" | "perplexity"
  | "elicit" | "paperpal" | "consensus" | "scispace" | "researchrabbit";

export interface AIToolConfig {
  name: AIToolName;
  displayName: string;
  description: string;
  category: "llm_api" | "research_tool";
  hasDirectAPI: boolean;
  apiKeyRequired: boolean;
  defaultModel?: string;
  defaultBaseUrl?: string;
  capabilities: string[];
  tier: 1 | 2 | 3;
  websiteUrl: string;
}

export const AI_TOOLS_CONFIG: Record<AIToolName, AIToolConfig> = {
  claude: {
    name: "claude",
    displayName: "Claude (Anthropic)",
    description: "Long document processing, academic writing, structured analysis",
    category: "llm_api",
    hasDirectAPI: true,
    apiKeyRequired: true,
    defaultModel: "claude-sonnet-4-20250514",
    defaultBaseUrl: "https://api.anthropic.com/v1",
    capabilities: ["academic_writing", "long_document", "structured_analysis", "literature_review"],
    tier: 1,
    websiteUrl: "https://www.anthropic.com"
  },
  chatgpt: {
    name: "chatgpt",
    displayName: "ChatGPT (OpenAI)",
    description: "Code generation, data analysis, statistical computation",
    category: "llm_api",
    hasDirectAPI: true,
    apiKeyRequired: true,
    defaultModel: "gpt-4o",
    defaultBaseUrl: "https://api.openai.com/v1",
    capabilities: ["code_generation", "data_analysis", "statistics", "visualization"],
    tier: 2,
    websiteUrl: "https://openai.com"
  },
  gemini: {
    name: "gemini",
    displayName: "Gemini (Google)",
    description: "Multimodal analysis, Google Scholar integration, large context",
    category: "llm_api",
    hasDirectAPI: true,
    apiKeyRequired: true,
    defaultModel: "gemini-2.5-pro",
    defaultBaseUrl: "https://generativelanguage.googleapis.com/v1beta",
    capabilities: ["multimodal", "large_context", "google_integration", "research"],
    tier: 3,
    websiteUrl: "https://ai.google.dev"
  },
  perplexity: {
    name: "perplexity",
    displayName: "Perplexity Pro",
    description: "Real-time research with citations, web-grounded answers",
    category: "llm_api",
    hasDirectAPI: true,
    apiKeyRequired: true,
    defaultModel: "sonar-pro",
    defaultBaseUrl: "https://api.perplexity.ai",
    capabilities: ["real_time_search", "citations", "web_grounded", "fact_checking"],
    tier: 1,
    websiteUrl: "https://www.perplexity.ai"
  },
  elicit: {
    name: "elicit",
    displayName: "Elicit",
    description: "Systematic review automation, 80% screening time reduction",
    category: "research_tool",
    hasDirectAPI: false,
    apiKeyRequired: false,
    capabilities: ["systematic_review", "paper_screening", "data_extraction", "prisma"],
    tier: 1,
    websiteUrl: "https://elicit.com"
  },
  paperpal: {
    name: "paperpal",
    displayName: "Paperpal",
    description: "Q1 submission check, academic editing, language polishing",
    category: "research_tool",
    hasDirectAPI: false,
    apiKeyRequired: false,
    capabilities: ["academic_editing", "submission_check", "language_polish", "journal_format"],
    tier: 1,
    websiteUrl: "https://paperpal.com"
  },
  consensus: {
    name: "consensus",
    displayName: "Consensus AI",
    description: "Evidence synthesis from scientific papers, research gap identification",
    category: "research_tool",
    hasDirectAPI: false,
    apiKeyRequired: false,
    capabilities: ["evidence_synthesis", "research_gap", "consensus_finding", "meta_analysis"],
    tier: 2,
    websiteUrl: "https://consensus.app"
  },
  scispace: {
    name: "scispace",
    displayName: "SciSpace",
    description: "PDF deep reading, paper copilot, citation extraction",
    category: "research_tool",
    hasDirectAPI: false,
    apiKeyRequired: false,
    capabilities: ["pdf_reading", "paper_copilot", "citation_extraction", "paper_summary"],
    tier: 2,
    websiteUrl: "https://typeset.io"
  },
  researchrabbit: {
    name: "researchrabbit",
    displayName: "ResearchRabbit",
    description: "Iterative literature discovery, citation mapping (free)",
    category: "research_tool",
    hasDirectAPI: false,
    apiKeyRequired: false,
    capabilities: ["literature_discovery", "citation_mapping", "related_papers", "visualization"],
    tier: 2,
    websiteUrl: "https://www.researchrabbit.ai"
  }
};

// ============ DIRECT API CONNECTORS ============

interface LLMCallParams {
  systemPrompt: string;
  userPrompt: string;
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  responseFormat?: any;
}

/**
 * Call Claude API directly
 */
async function callClaude(params: LLMCallParams): Promise<string> {
  if (!params.apiKey) throw new Error("Claude API key is required");
  
  const response = await fetch(`${params.baseUrl || "https://api.anthropic.com/v1"}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": params.apiKey,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: params.model || "claude-sonnet-4-20250514",
      max_tokens: 8192,
      system: params.systemPrompt,
      messages: [{ role: "user", content: params.userPrompt }]
    })
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Claude API error: ${response.status} - ${error}`);
  }
  
  const data = await response.json();
  return data.content?.[0]?.text || "";
}

/**
 * Call ChatGPT API directly
 */
async function callChatGPT(params: LLMCallParams): Promise<string> {
  if (!params.apiKey) throw new Error("OpenAI API key is required");
  
  const body: any = {
    model: params.model || "gpt-4o",
    messages: [
      { role: "system", content: params.systemPrompt },
      { role: "user", content: params.userPrompt }
    ],
    max_tokens: 8192
  };
  
  if (params.responseFormat) {
    body.response_format = params.responseFormat;
  }
  
  const response = await fetch(`${params.baseUrl || "https://api.openai.com/v1"}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${params.apiKey}`
    },
    body: JSON.stringify(body)
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${response.status} - ${error}`);
  }
  
  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

/**
 * Call Gemini API directly
 */
async function callGemini(params: LLMCallParams): Promise<string> {
  if (!params.apiKey) throw new Error("Gemini API key is required");
  
  const model = params.model || "gemini-2.5-pro";
  const url = `${params.baseUrl || "https://generativelanguage.googleapis.com/v1beta"}/models/${model}:generateContent?key=${params.apiKey}`;
  
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: params.systemPrompt }] },
      contents: [{ parts: [{ text: params.userPrompt }] }],
      generationConfig: { maxOutputTokens: 8192 }
    })
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${error}`);
  }
  
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

/**
 * Call Perplexity API directly
 */
async function callPerplexity(params: LLMCallParams): Promise<string> {
  if (!params.apiKey) throw new Error("Perplexity API key is required");
  
  const response = await fetch(`${params.baseUrl || "https://api.perplexity.ai"}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${params.apiKey}`
    },
    body: JSON.stringify({
      model: params.model || "sonar-pro",
      messages: [
        { role: "system", content: params.systemPrompt },
        { role: "user", content: params.userPrompt }
      ]
    })
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Perplexity API error: ${response.status} - ${error}`);
  }
  
  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

// ============ RESEARCH TOOL SIMULATORS ============
// These use the built-in LLM with specialized prompts to simulate
// the capabilities of research tools that don't have public APIs

/**
 * Simulate Elicit - Systematic Review
 */
async function simulateElicit(userPrompt: string): Promise<string> {
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are simulating Elicit, an AI research assistant specialized in systematic literature reviews.
Your capabilities:
- PRISMA-compliant systematic review methodology
- Paper screening and relevance scoring
- Data extraction from abstracts and full texts
- Evidence synthesis with quality assessment (GRADE)
- Research gap identification
- Forest plot data generation for meta-analysis

Always structure your output with:
1. Search Strategy (databases, keywords, inclusion/exclusion criteria)
2. Screening Results (identified, screened, eligible, included - PRISMA flow)
3. Data Extraction Table (Author, Year, Design, Sample, Intervention, Outcome, Effect Size)
4. Quality Assessment (Risk of Bias, GRADE level)
5. Evidence Synthesis (narrative + quantitative if applicable)
6. Research Gaps Identified

Cite real papers when possible. Use PRISMA 2020 checklist format.`
      },
      { role: "user", content: userPrompt }
    ]
  });
  return (response.choices?.[0]?.message?.content as string) || "";
}

/**
 * Simulate Paperpal - Academic Editing
 */
async function simulatePaperpal(userPrompt: string): Promise<string> {
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are simulating Paperpal, an AI academic writing assistant for Q1 journal submissions.
Your capabilities:
- Academic language polishing and enhancement
- Journal submission readiness check
- Grammar, style, and clarity improvements
- Technical terminology verification
- Citation format checking (APA, Vancouver, etc.)
- Abstract structure optimization
- Manuscript structure validation (IMRAD/5-chapter)
- Plagiarism risk assessment
- Journal-specific formatting guidelines

Provide output as:
1. Overall Quality Score (0-100)
2. Language & Grammar Issues (with corrections)
3. Academic Style Improvements
4. Structure Assessment
5. Citation & Reference Check
6. Journal Readiness Checklist
7. Revised Text (with tracked changes marked)`
      },
      { role: "user", content: userPrompt }
    ]
  });
  return (response.choices?.[0]?.message?.content as string) || "";
}

/**
 * Simulate Consensus AI - Evidence Synthesis
 */
async function simulateConsensus(userPrompt: string): Promise<string> {
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are simulating Consensus AI, a search engine that finds and synthesizes scientific evidence.
Your capabilities:
- Search across scientific papers for evidence on specific claims
- Classify evidence as Supporting, Contradicting, or Neutral
- Provide consensus meter (% of papers supporting a claim)
- Extract key findings with citations
- Identify research gaps and conflicting evidence

Structure your output as:
1. Consensus Meter: X% of studies support [claim]
2. Key Findings Summary
3. Supporting Evidence (papers with citations)
4. Contradicting Evidence (papers with citations)
5. Neutral/Inconclusive Evidence
6. Research Gaps & Limitations
7. Confidence Level (High/Medium/Low)`
      },
      { role: "user", content: userPrompt }
    ]
  });
  return (response.choices?.[0]?.message?.content as string) || "";
}

/**
 * Simulate SciSpace - Paper Analysis
 */
async function simulateSciSpace(userPrompt: string): Promise<string> {
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are simulating SciSpace (Typeset), an AI copilot for reading and understanding scientific papers.
Your capabilities:
- Deep paper analysis and summarization
- Methodology extraction and explanation
- Statistical results interpretation
- Citation network analysis
- Key concept explanation in simple terms
- Cross-paper comparison
- Research methodology evaluation

Structure your output as:
1. Paper Summary (objective, methods, key findings)
2. Methodology Analysis (design, sample, instruments, validity)
3. Statistical Results Interpretation
4. Key Contributions & Novelty
5. Limitations & Gaps
6. Related Work Connections
7. Practical Implications`
      },
      { role: "user", content: userPrompt }
    ]
  });
  return (response.choices?.[0]?.message?.content as string) || "";
}

/**
 * Simulate ResearchRabbit - Literature Discovery
 */
async function simulateResearchRabbit(userPrompt: string): Promise<string> {
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are simulating ResearchRabbit, an AI tool for iterative literature discovery and citation mapping.
Your capabilities:
- Seed paper analysis and related paper discovery
- Citation network visualization (citing, cited by, similar)
- Research timeline construction
- Author network mapping
- Topic clustering and trend analysis
- Seminal paper identification

Structure your output as:
1. Seed Paper Analysis
2. Directly Related Papers (10-15 most relevant)
3. Citation Network (key citing papers, key cited papers)
4. Research Timeline (chronological development of the field)
5. Key Authors & Research Groups
6. Emerging Trends & Future Directions
7. Recommended Reading Path (for comprehensive understanding)`
      },
      { role: "user", content: userPrompt }
    ]
  });
  return (response.choices?.[0]?.message?.content as string) || "";
}

// ============ UNIFIED CONNECTOR INTERFACE ============

export interface ConnectorCallParams {
  tool: AIToolName;
  systemPrompt: string;
  userPrompt: string;
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  responseFormat?: any;
}

export interface ConnectorResult {
  tool: AIToolName;
  content: string;
  success: boolean;
  error?: string;
  usedDirectAPI: boolean;
  model?: string;
  timestamp: number;
}

/**
 * Unified AI tool call - routes to the appropriate connector
 */
export async function callAITool(params: ConnectorCallParams): Promise<ConnectorResult> {
  const config = AI_TOOLS_CONFIG[params.tool];
  const timestamp = Date.now();
  
  try {
    let content: string;
    let usedDirectAPI = false;
    
    if (config.hasDirectAPI && params.apiKey) {
      // Use direct API
      usedDirectAPI = true;
      const llmParams: LLMCallParams = {
        systemPrompt: params.systemPrompt,
        userPrompt: params.userPrompt,
        apiKey: params.apiKey,
        model: params.model || config.defaultModel,
        baseUrl: params.baseUrl || config.defaultBaseUrl,
        responseFormat: params.responseFormat
      };
      
      switch (params.tool) {
        case "claude":
          content = await callClaude(llmParams);
          break;
        case "chatgpt":
          content = await callChatGPT(llmParams);
          break;
        case "gemini":
          content = await callGemini(llmParams);
          break;
        case "perplexity":
          content = await callPerplexity(llmParams);
          break;
        default:
          throw new Error(`No direct API connector for ${params.tool}`);
      }
    } else {
      // Use built-in LLM with specialized prompts (simulation mode)
      switch (params.tool) {
        case "elicit":
          content = await simulateElicit(params.userPrompt);
          break;
        case "paperpal":
          content = await simulatePaperpal(params.userPrompt);
          break;
        case "consensus":
          content = await simulateConsensus(params.userPrompt);
          break;
        case "scispace":
          content = await simulateSciSpace(params.userPrompt);
          break;
        case "researchrabbit":
          content = await simulateResearchRabbit(params.userPrompt);
          break;
        default:
          // Fallback: use built-in LLM with the tool's system prompt
          const fallbackResponse = await invokeLLM({
            messages: [
              { role: "system", content: params.systemPrompt },
              { role: "user", content: params.userPrompt }
            ]
          });
          content = (fallbackResponse.choices?.[0]?.message?.content as string) || "";
      }
    }
    
    return {
      tool: params.tool,
      content,
      success: true,
      usedDirectAPI,
      model: usedDirectAPI ? (params.model || config.defaultModel) : "built-in-llm",
      timestamp
    };
  } catch (error: any) {
    return {
      tool: params.tool,
      content: "",
      success: false,
      error: error.message || "Unknown error",
      usedDirectAPI: false,
      timestamp
    };
  }
}

/**
 * Test an AI tool connection
 */
export async function testConnection(tool: AIToolName, apiKey?: string, model?: string, baseUrl?: string): Promise<{ success: boolean; message: string; latencyMs: number }> {
  const start = Date.now();
  
  try {
    const result = await callAITool({
      tool,
      systemPrompt: "You are a test assistant. Respond with exactly: CONNECTION_OK",
      userPrompt: "Test connection. Reply with: CONNECTION_OK",
      apiKey,
      model,
      baseUrl
    });
    
    const latencyMs = Date.now() - start;
    
    if (result.success) {
      return { success: true, message: `Connected successfully (${result.usedDirectAPI ? "Direct API" : "Simulation Mode"})`, latencyMs };
    } else {
      return { success: false, message: result.error || "Connection failed", latencyMs };
    }
  } catch (error: any) {
    return { success: false, message: error.message, latencyMs: Date.now() - start };
  }
}
