#!/usr/bin/env node
import { startStdioMcpServer } from "./lib/stdio-server.js";
startStdioMcpServer("bigcommerce", "bigcommerce-scraper-mcp");
