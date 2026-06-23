import { ENV } from "./env";

export type Role = "system" | "user" | "assistant" | "tool" | "function";

export type TextContent = {
  type: "text";
  text: string;
};

export type ImageContent = {
  type: "image_url";
  image_url: {
    url: string;
    detail?: "auto" | "low" | "high";
  };
};

export type FileContent = {
  type: "file_url";
  file_url: {
    url: string;
    mime_type?: "audio/mpeg" | "audio/wav" | "application/pdf" | "audio/mp4" | "video/mp4" ;
  };
};

export type MessageContent = string | TextContent | ImageContent | FileContent;

export type Message = {
  role: Role;
  content: MessageContent | MessageContent[];
  name?: string;
  tool_call_id?: string;
};

export type Tool = {
  type: "function";
  function: {
    name: string;
    description?: string;
    parameters?: Record<string, unknown>;
  };
};

export type ToolChoicePrimitive = "none" | "auto" | "required";
export type ToolChoiceByName = { name: string };
export type ToolChoiceExplicit = {
  type: "function";
  function: {
    name: string;
  };
};

export type ToolChoice =
  | ToolChoicePrimitive
  | ToolChoiceByName
  | ToolChoiceExplicit;

export type InvokeParams = {
  messages: Message[];
  tools?: Tool[];
  toolChoice?: ToolChoice;
  tool_choice?: ToolChoice;
  maxTokens?: number;
  max_tokens?: number;
  outputSchema?: OutputSchema;
  output_schema?: OutputSchema;
  responseFormat?: ResponseFormat;
  response_format?: ResponseFormat;
};

export type ToolCall = {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
};

export type InvokeResult = {
  id: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: Role;
      content: string | Array<TextContent | ImageContent | FileContent>;
      tool_calls?: ToolCall[];
    };
    finish_reason: string | null;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
};

export type JsonSchema = {
  name: string;
  schema: Record<string, unknown>;
  strict?: boolean;
};

export type OutputSchema = JsonSchema;

export type ResponseFormat =
  | { type: "text" }
  | { type: "json_object" }
  | { type: "json_schema"; json_schema: JsonSchema };

const ensureArray = (
  value: MessageContent | MessageContent[]
): MessageContent[] => (Array.isArray(value) ? value : [value]);

const normalizeContentPart = (
  part: MessageContent
): TextContent | ImageContent | FileContent => {
  if (typeof part === "string") {
    return { type: "text", text: part };
  }

  if (part.type === "text") {
    return part;
  }

  if (part.type === "image_url") {
    return part;
  }

  if (part.type === "file_url") {
    return part;
  }

  throw new Error("Unsupported message content part");
};

const normalizeMessage = (message: Message) => {
  const { role, name, tool_call_id } = message;

  if (role === "tool" || role === "function") {
    const content = ensureArray(message.content)
      .map(part => (typeof part === "string" ? part : JSON.stringify(part)))
      .join("\n");

    return {
      role,
      name,
      tool_call_id,
      content,
    };
  }

  const contentParts = ensureArray(message.content).map(normalizeContentPart);

  // If there's only text content, collapse to a single string for compatibility
  if (contentParts.length === 1 && contentParts[0].type === "text") {
    return {
      role,
      name,
      content: contentParts[0].text,
    };
  }

  return {
    role,
    name,
    content: contentParts,
  };
};

const normalizeToolChoice = (
  toolChoice: ToolChoice | undefined,
  tools: Tool[] | undefined
): "none" | "auto" | ToolChoiceExplicit | undefined => {
  if (!toolChoice) return undefined;

  if (toolChoice === "none" || toolChoice === "auto") {
    return toolChoice;
  }

  if (toolChoice === "required") {
    if (!tools || tools.length === 0) {
      throw new Error(
        "tool_choice 'required' was provided but no tools were configured"
      );
    }

    if (tools.length > 1) {
      throw new Error(
        "tool_choice 'required' needs a single tool or specify the tool name explicitly"
      );
    }

    return {
      type: "function",
      function: { name: tools[0].function.name },
    };
  }

  if ("name" in toolChoice) {
    return {
      type: "function",
      function: { name: toolChoice.name },
    };
  }

  return toolChoice;
};

const resolveApiUrl = () =>
  ENV.anthropicBaseUrl && ENV.anthropicBaseUrl.trim().length > 0
    ? `${ENV.anthropicBaseUrl.replace(/\/$/, "")}/v1/messages`
    : "https://api.anthropic.com/v1/messages";

const assertApiKey = () => {
  if (!ENV.anthropicApiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not configured. Set it in your .env file."
    );
  }
};

const normalizeResponseFormat = ({
  responseFormat,
  response_format,
  outputSchema,
  output_schema,
}: {
  responseFormat?: ResponseFormat;
  response_format?: ResponseFormat;
  outputSchema?: OutputSchema;
  output_schema?: OutputSchema;
}):
  | { type: "json_schema"; json_schema: JsonSchema }
  | { type: "text" }
  | { type: "json_object" }
  | undefined => {
  const explicitFormat = responseFormat || response_format;
  if (explicitFormat) {
    if (
      explicitFormat.type === "json_schema" &&
      !explicitFormat.json_schema?.schema
    ) {
      throw new Error(
        "responseFormat json_schema requires a defined schema object"
      );
    }
    return explicitFormat;
  }

  const schema = outputSchema || output_schema;
  if (!schema) return undefined;

  if (!schema.name || !schema.schema) {
    throw new Error("outputSchema requires both name and schema");
  }

  return {
    type: "json_schema",
    json_schema: {
      name: schema.name,
      schema: schema.schema,
      ...(typeof schema.strict === "boolean" ? { strict: schema.strict } : {}),
    },
  };
};

/* ============================================================================
 * Anthropic (Claude) adapter
 * --------------------------------------------------------------------------
 * The rest of the codebase calls `invokeLLM` with an OpenAI-style payload and
 * expects an OpenAI-style `InvokeResult` back (it reads
 * `result.choices[0].message.content` and, for structured outputs, JSON.parse()s
 * that string). This adapter translates to/from the Anthropic Messages API so
 * none of the callers need to change.
 * ========================================================================== */

const ANTHROPIC_VERSION = "2023-06-01";

type AnthropicTextBlock = { type: "text"; text: string };
type AnthropicImageBlock = {
  type: "image";
  source: { type: "url"; url: string };
};
type AnthropicContentBlock = AnthropicTextBlock | AnthropicImageBlock;

function toAnthropicContent(
  content: MessageContent | MessageContent[]
): string | AnthropicContentBlock[] {
  const parts = ensureArray(content).map(normalizeContentPart);
  if (parts.length === 1 && parts[0].type === "text") {
    return parts[0].text;
  }
  const blocks: AnthropicContentBlock[] = [];
  for (const part of parts) {
    if (part.type === "text") {
      blocks.push({ type: "text", text: part.text });
    } else if (part.type === "image_url") {
      blocks.push({ type: "image", source: { type: "url", url: part.image_url.url } });
    } else if (part.type === "file_url") {
      // Files (audio/pdf) are not generally supported as inline URLs here;
      // surface the reference as text so the model still has context.
      blocks.push({ type: "text", text: `[file] ${part.file_url.url}` });
    }
  }
  return blocks.length > 0 ? blocks : "";
}

export async function invokeLLM(params: InvokeParams): Promise<InvokeResult> {
  assertApiKey();

  const {
    messages,
    tools,
    toolChoice,
    tool_choice,
    outputSchema,
    output_schema,
    responseFormat,
    response_format,
    maxTokens,
    max_tokens,
  } = params;

  // Separate system prompt(s) from the conversation.
  const systemPrompts: string[] = [];
  const convo: Array<{ role: "user" | "assistant"; content: string | AnthropicContentBlock[] }> = [];

  for (const message of messages) {
    if (message.role === "system") {
      const text = ensureArray(message.content)
        .map(p => (typeof p === "string" ? p : p.type === "text" ? p.text : JSON.stringify(p)))
        .join("\n");
      systemPrompts.push(text);
      continue;
    }
    // tool / function results are folded into the user turn as plain text.
    const role: "user" | "assistant" = message.role === "assistant" ? "assistant" : "user";
    convo.push({ role, content: toAnthropicContent(message.content) });
  }

  const normalizedResponseFormat = normalizeResponseFormat({
    responseFormat,
    response_format,
    outputSchema,
    output_schema,
  });

  const payload: Record<string, unknown> = {
    model: ENV.anthropicModel,
    max_tokens: maxTokens ?? max_tokens ?? 8192,
    messages: convo.length > 0 ? convo : [{ role: "user", content: "" }],
  };

  // Build the tool list (caller-supplied tools + structured-output tool).
  const anthropicTools: Array<Record<string, unknown>> = [];
  if (tools && tools.length > 0) {
    for (const t of tools) {
      anthropicTools.push({
        name: t.function.name,
        description: t.function.description ?? "",
        input_schema: t.function.parameters ?? { type: "object", properties: {} },
      });
    }
  }

  // Structured output → force a single tool call whose input is the JSON result.
  let structuredToolName: string | null = null;
  if (normalizedResponseFormat?.type === "json_schema") {
    structuredToolName = normalizedResponseFormat.json_schema.name || "structured_output";
    anthropicTools.push({
      name: structuredToolName,
      description:
        "Return the result strictly conforming to the provided JSON schema.",
      input_schema: normalizedResponseFormat.json_schema.schema,
    });
    payload.tool_choice = { type: "tool", name: structuredToolName };
  } else if (normalizedResponseFormat?.type === "json_object") {
    systemPrompts.push("Respond with a single valid JSON object and nothing else.");
  } else {
    // Honour an explicit caller tool_choice when no structured output is set.
    const normalizedToolChoice = normalizeToolChoice(toolChoice || tool_choice, tools);
    if (normalizedToolChoice && typeof normalizedToolChoice === "object") {
      payload.tool_choice = { type: "tool", name: normalizedToolChoice.function.name };
    } else if (normalizedToolChoice === "auto" || normalizedToolChoice === "none") {
      payload.tool_choice = { type: normalizedToolChoice };
    }
  }

  if (anthropicTools.length > 0) {
    payload.tools = anthropicTools;
  }
  if (systemPrompts.length > 0) {
    payload.system = systemPrompts.join("\n\n");
  }

  const response = await fetch(resolveApiUrl(), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": ENV.anthropicApiKey,
      "anthropic-version": ANTHROPIC_VERSION,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `LLM invoke failed: ${response.status} ${response.statusText} – ${errorText}`
    );
  }

  const data = (await response.json()) as {
    id: string;
    model: string;
    stop_reason: string | null;
    content: Array<
      | { type: "text"; text: string }
      | { type: "tool_use"; id: string; name: string; input: unknown }
    >;
    usage?: { input_tokens: number; output_tokens: number };
  };

  // Translate Anthropic content blocks back into an OpenAI-shaped result.
  let contentString = "";
  const toolCalls: ToolCall[] = [];

  for (const block of data.content ?? []) {
    if (block.type === "text") {
      contentString += block.text;
    } else if (block.type === "tool_use") {
      const argsJson = JSON.stringify(block.input ?? {});
      if (structuredToolName && block.name === structuredToolName) {
        // Structured output: expose the JSON directly as message content.
        contentString = argsJson;
      } else {
        toolCalls.push({
          id: block.id,
          type: "function",
          function: { name: block.name, arguments: argsJson },
        });
      }
    }
  }

  return {
    id: data.id,
    created: Math.floor(Date.now() / 1000),
    model: data.model,
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: contentString,
          ...(toolCalls.length > 0 ? { tool_calls: toolCalls } : {}),
        },
        finish_reason: data.stop_reason ?? "stop",
      },
    ],
    usage: data.usage
      ? {
          prompt_tokens: data.usage.input_tokens,
          completion_tokens: data.usage.output_tokens,
          total_tokens: data.usage.input_tokens + data.usage.output_tokens,
        }
      : undefined,
  };
}
