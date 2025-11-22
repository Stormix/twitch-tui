#!/usr/bin/env bun

import { Command } from "commander";
import { render } from "ink";
import App from "./app";
import { ENTER_ALT_SCREEN_MODE, EXIT_ALT_SCREEN_MODE } from "./constants";

const main = async () => {
  const program = new Command();

  program
    .name("twitch-tui")
    .description("Twitch TUI application")
    .option("--channel <channel>", "Your channel")
    .parse(process.argv);

  const options = program.opts();

  process.stdout.write(ENTER_ALT_SCREEN_MODE);
  const instance = render(App({ channel: options.channel }));

  instance.waitUntilExit().then(() => {
    process.stdout.write(EXIT_ALT_SCREEN_MODE);
    process.exit(0);
  });
};

const cleanup = () => {
  process.stdout.write(EXIT_ALT_SCREEN_MODE);
  process.exit(0);
};

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);

if (import.meta.main) {
  main().catch((error) => {
    console.error(error);
    cleanup();
    process.exit(1);
  });
}
