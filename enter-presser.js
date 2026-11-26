// Presses Enter twice (random 0-2s gap) on the currently focused window,
// waits 2 minutes, then repeats. Windows only, no dependencies.
// Run: node enter-presser.js   |   Stop: Ctrl+C

const { execFile } = require("child_process");

const CYCLE_WAIT_MS = 2 * 60 * 1000;
const MAX_GAP_MS = 2000;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function pressEnter() {
  return new Promise((resolve, reject) => {
    execFile(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-Command",
       "(New-Object -ComObject WScript.Shell).SendKeys('{ENTER}')"],
      { windowsHide: true },
      (err) => (err ? reject(err) : resolve())
    );
  });
}

const time = () => new Date().toLocaleTimeString();

async function main() {
  console.log("Starting in 5 seconds - focus the target window. Ctrl+C to stop.");
  await sleep(5000);

  while (true) {
    await pressEnter();
    const gap = Math.floor(MAX_GAP_MS);
    console.log(`[${time()}] Enter #1, waiting ${gap} ms`);
    await sleep(gap);
    await pressEnter();
    console.log(`[${time()}] Enter #2, next round in 2 minutes`);
    await sleep(CYCLE_WAIT_MS);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
