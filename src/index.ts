#!/usr/bin/env node

/**
 * 3D MCP Server — AI-driven 3D model generation with OpenSCAD
 */

import { ThreeDMCPServer } from './mcp-server.js';

async function main() {
  const server = new ThreeDMCPServer();

  process.on('SIGINT', () => {
    console.error('\n🛑 Shutting down 3D MCP Server...');
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.error('\n🛑 Shutting down 3D MCP Server...');
    process.exit(0);
  });

  await server.start();
}

main().catch((error) => {
  console.error('❌ Failed to start 3D MCP Server:', error);
  process.exit(1);
});
