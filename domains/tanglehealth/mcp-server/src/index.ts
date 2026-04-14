/**
 * Tangle Health MCP server — scaffold.
 *
 * Clinical tools (FHIR fetch, appointment search, triage helpers)
 * land in a later milestone. This file exists so the heart organ
 * path in domains/tanglehealth/anatomy.yaml validates.
 */

export const tangleHealthMcpInfo = {
  name: "@tanglehealth/mcp-server",
  organ: "heart",
  version: "0.1.0",
} as const;
