import { randomBytes } from "node:crypto";
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { promisify } from "node:util";
import { createCanvas, joinSession } from "@microsoft/copilot-sdk/extension";

const execFileAsync = promisify(execFile);
const repository = "wasserfall-matrix/Lernstein";
const workflow = "pages.yml";
const actionsUrl = `https://github.com/${repository}/actions/workflows/${workflow}`;
const servers = new Map();
const deployment = {
    phase: "idle",
    message: "Bereit zur Veröffentlichung.",
    runUrl: null,
    runId: null,
};
let deploymentTask = null;

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function ghEnvironment() {
    const env = { ...process.env };
    if (!env.GH_TOKEN) {
        throw new Error("Copilot muss GH_TOKEN für diese Erweiterung freigeben, bevor sie Workflows starten kann.");
    }
    delete env.GITHUB_TOKEN;
    delete env.GH_ENTERPRISE_TOKEN;
    env.GH_HOST = "github.com";
    return env;
}

async function runGh(args) {
    const { stdout } = await execFileAsync("gh", args, {
        cwd: session.workspacePath ?? process.cwd(),
        env: ghEnvironment(),
        timeout: 30_000,
        maxBuffer: 1024 * 1024,
        windowsHide: true,
    });
    return stdout.trim();
}

function safeErrorMessage(error) {
    const detail = String(error.stderr || error.message || "Unbekannter Fehler")
        .replace(/\u001b\[[0-9;]*m/g, "")
        .replace(/\s+/g, " ")
        .slice(0, 320);
    return `Start fehlgeschlagen: ${detail}`;
}

function updateFromRun(run) {
    const runId = String(run.databaseId ?? "");
    deployment.runId = /^\d+$/.test(runId) ? runId : deployment.runId;
    deployment.runUrl = /^\d+$/.test(runId)
        ? `https://github.com/${repository}/actions/runs/${runId}`
        : actionsUrl;

    if (run.status === "completed") {
        deployment.phase = run.conclusion === "success" ? "success" : "failure";
        deployment.message = run.conclusion === "success"
            ? "Lernstein wurde erfolgreich veröffentlicht."
            : "Der Workflow ist fehlgeschlagen. Öffne den Lauf für Details.";
    } else {
        deployment.phase = run.status === "in_progress" ? "running" : "queued";
        deployment.message = deployment.phase === "running"
            ? "Die Veröffentlichung läuft."
            : "GitHub hat den Workflow angenommen.";
    }
}

async function findDispatchedRun(startedAt) {
    for (let attempt = 0; attempt < 30; attempt += 1) {
        const output = await runGh([
            "run", "list",
            "--repo", repository,
            "--workflow", workflow,
            "--event", "workflow_dispatch",
            "--branch", "main",
            "--limit", "5",
            "--json", "databaseId,status,conclusion,createdAt",
        ]);
        const runs = JSON.parse(output);
        const run = runs.find((item) => Date.parse(item.createdAt) >= startedAt - 30_000);
        if (run) return run;
        await sleep(3_000);
    }
    return null;
}

async function monitorRun(runId) {
    for (let attempt = 0; attempt < 90; attempt += 1) {
        if (deployment.phase === "success" || deployment.phase === "failure") return;
        await sleep(5_000);
        const output = await runGh([
            "run", "view", runId,
            "--repo", repository,
            "--json", "databaseId,status,conclusion",
        ]);
        updateFromRun(JSON.parse(output));
    }

    if (deployment.phase === "running" || deployment.phase === "queued") {
        deployment.phase = "unavailable";
        deployment.message = "Der Lauf dauert länger als erwartet. Aktualisiere den Status oder prüfe GitHub Actions.";
    }
}

async function findActiveRun() {
    const output = await runGh([
        "run", "list",
        "--repo", repository,
        "--workflow", workflow,
        "--branch", "main",
        "--limit", "5",
        "--json", "databaseId,status,conclusion,createdAt",
    ]);
    return JSON.parse(output).find((run) => run.status !== "completed") ?? null;
}

function beginDeployment() {
    if (deploymentTask) return;

    const startedAt = Date.now();
    deployment.phase = "dispatching";
    deployment.message = "GitHub Actions wird gestartet …";
    deployment.runUrl = actionsUrl;

    deploymentTask = (async () => {
        try {
            const activeRun = await findActiveRun();
            if (activeRun) {
                updateFromRun(activeRun);
                await monitorRun(deployment.runId);
                return;
            }

            await runGh([
                "workflow", "run", workflow,
                "--repo", repository,
                "--ref", "main",
            ]);
            deployment.phase = "queued";
            deployment.message = "Workflow ausgelöst. Suche den GitHub-Lauf …";
            const run = await findDispatchedRun(startedAt);
            if (run) {
                updateFromRun(run);
                await monitorRun(deployment.runId);
            } else {
                deployment.phase = "unavailable";
                deployment.message = "Workflow ausgelöst; der Lauf ist noch nicht sichtbar. Aktualisiere den Status oder prüfe GitHub Actions.";
                deployment.runUrl = actionsUrl;
            }
        } catch (error) {
            deployment.phase = "error";
            deployment.message = safeErrorMessage(error);
            deployment.runUrl = actionsUrl;
        } finally {
            deploymentTask = null;
        }
    })();
}

function refreshDeployment() {
    if (deploymentTask) return;

    deployment.phase = "checking";
    deployment.message = "GitHub-Lauf wird gesucht …";
    deploymentTask = (async () => {
        try {
            if (!deployment.runId) {
                const activeRun = await findActiveRun();
                if (!activeRun) {
                    deployment.phase = "error";
                    deployment.message = "Kein aktiver Lauf gefunden. Prüfe GitHub Actions oder starte erneut.";
                    deployment.runUrl = actionsUrl;
                    return;
                }
                updateFromRun(activeRun);
            }

            const runId = deployment.runId;
            const output = await runGh([
                "run", "view", runId,
                "--repo", repository,
                "--json", "databaseId,status,conclusion",
            ]);
            updateFromRun(JSON.parse(output));
            if (deployment.phase === "running" || deployment.phase === "queued") {
                await monitorRun(runId);
            }
        } catch (error) {
            deployment.phase = "unavailable";
            deployment.message = safeErrorMessage(error);
        } finally {
            deploymentTask = null;
        }
    })();
}

function sendJson(response, status, value) {
    response.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
    });
    response.end(JSON.stringify(value));
}

function renderHtml(csrfToken, nonce) {
    return `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <title>Lernstein veröffentlichen</title>
    <style nonce="${nonce}">
      :root {
        color-scheme: light dark;
        --paper: var(--background-color-default, #edf3ef);
        --ink: var(--text-color-default, #203433);
        --muted: var(--text-color-muted, #526865);
        --rule: var(--border-color-default, #a9beb7);
        --teal: #176f67;
        --button-ink: var(--color-white, #ffffff);
        --focus: var(--color-focus-outline, #805c12);
        font-family: var(--font-sans, "Avenir Next", Avenir, "Segoe UI", sans-serif);
        color: var(--ink);
        background: var(--paper);
      }
      :root[data-color-mode="dark"] {
        --teal: #89d6c6;
        --button-ink: #172626;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        padding: 28px clamp(18px, 6vw, 40px);
        background: var(--paper);
        font-size: var(--text-body-medium, 14px);
        line-height: var(--leading-body-medium, 20px);
      }
      main { max-width: 520px; margin: 0 auto; }
      h1 {
        margin: 0;
        font-size: var(--text-title-large, 25px);
        line-height: var(--leading-title-large, 30px);
        letter-spacing: -0.035em;
      }
      p { color: var(--muted); line-height: 1.55; }
      .intro { margin: 9px 0 25px; max-width: 50ch; }
      .rule { height: 1px; border: 0; background: var(--rule); margin: 0 0 22px; }
      .status { display: flex; align-items: flex-start; gap: 12px; min-height: 46px; }
      .status-mark {
        flex: 0 0 12px;
        width: 12px;
        height: 12px;
        margin-top: 5px;
        border: 2px solid var(--muted);
        border-radius: 50%;
      }
      [data-phase="dispatching"] .status-mark,
      [data-phase="queued"] .status-mark,
      [data-phase="running"] .status-mark { border-color: var(--teal); background: var(--teal); }
      [data-phase="success"] .status-mark { border-color: #24744d; background: #24744d; }
      [data-phase="failure"] .status-mark,
      [data-phase="error"] .status-mark { border-color: #a63e36; background: #a63e36; }
      #status-message { margin: 0; color: var(--ink); }
      button {
        width: 100%;
        min-height: 50px;
        margin-top: 18px;
        padding: 12px 18px;
        border: 0;
        border-radius: 12px;
        color: var(--button-ink);
        background: var(--teal);
        font: inherit;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 160ms ease-out, opacity 160ms ease-out;
      }
      button:hover:not(:disabled) { background: #105b55; }
      button:focus-visible, a:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
      button:disabled { cursor: wait; opacity: 0.72; }
      a { display: inline-block; margin-top: 15px; color: var(--teal); font-weight: 650; }
      .note { margin: 20px 0 0; font-size: 13px; }
      :root[data-color-mode="dark"] button:hover:not(:disabled) { background: #a9e3d6; }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { transition-duration: 0.01ms !important; }
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Lernstein veröffentlichen</h1>
      <p class="intro">Starte den geprüften GitHub-Actions-Workflow für <strong>main</strong>. Die Veröffentlichung beginnt erst nach deinem Klick.</p>
      <hr class="rule">
      <section id="status" class="status" data-phase="idle" aria-live="polite" aria-atomic="true">
        <span class="status-mark" aria-hidden="true"></span>
        <p id="status-message">Bereit zur Veröffentlichung.</p>
      </section>
      <button id="deploy" type="button">Jetzt veröffentlichen</button>
      <a id="actions-link" href="${actionsUrl}" target="_blank" rel="noopener noreferrer">Workflow auf GitHub ansehen</a>
      <p class="note">Vor dem Deploy prüft GitHub JavaScript, Tests und Datendateien. Copilot fragt vorab, ob die Erweiterung GH_TOKEN verwenden darf; es wird nicht gespeichert.</p>
    </main>
    <script nonce="${nonce}">
      const token = "${csrfToken}";
      const button = document.querySelector("#deploy");
      const status = document.querySelector("#status");
      const message = document.querySelector("#status-message");
      const actionsLink = document.querySelector("#actions-link");
      const activePhases = new Set(["dispatching", "checking", "queued", "running"]);

      async function refresh() {
        try {
          const response = await fetch("/api/state", { cache: "no-store" });
          if (!response.ok) throw new Error("Status konnte nicht geladen werden.");
          const state = await response.json();
          status.dataset.phase = state.phase;
          message.textContent = state.message;
          button.disabled = activePhases.has(state.phase);
          button.textContent = activePhases.has(state.phase)
            ? state.phase === "checking" ? "Status wird geprüft …" : "Veröffentlichung läuft …"
            : state.phase === "unavailable" ? "Status aktualisieren"
            : state.phase === "success" ? "Erneut veröffentlichen" : "Jetzt veröffentlichen";
          actionsLink.href = state.runUrl || "${actionsUrl}";
          if (activePhases.has(state.phase)) window.setTimeout(refresh, 4000);
        } catch (error) {
          status.dataset.phase = "error";
          message.textContent = error.message;
        }
      }

      button.addEventListener("click", async () => {
        const endpoint = status.dataset.phase === "unavailable" ? "/api/refresh" : "/api/deploy";
        button.disabled = true;
        status.dataset.phase = endpoint === "/api/refresh" ? "checking" : "dispatching";
        message.textContent = endpoint === "/api/refresh"
          ? "GitHub-Lauf wird gesucht …"
          : "GitHub Actions wird gestartet …";
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "X-Lernstein-Token": token },
          });
          const state = await response.json();
          if (!response.ok) throw new Error(state.message || "Der Workflow konnte nicht gestartet werden.");
          await refresh();
        } catch (error) {
          status.dataset.phase = "error";
          message.textContent = error.message;
          button.disabled = false;
        }
      });

      refresh();
    </script>
  </body>
</html>`;
}

function startServer() {
    const csrfToken = randomBytes(32).toString("hex");
    const nonce = randomBytes(16).toString("base64");
    const server = createServer((request, response) => {
        const requestUrl = new URL(request.url ?? "/", "http://127.0.0.1");

        if (request.method === "GET" && requestUrl.pathname === "/") {
            response.writeHead(200, {
                "Content-Type": "text/html; charset=utf-8",
                "Cache-Control": "no-store",
                "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'none'`,
                "X-Content-Type-Options": "nosniff",
                "Referrer-Policy": "no-referrer",
            });
            response.end(renderHtml(csrfToken, nonce));
            return;
        }

        if (request.method === "GET" && requestUrl.pathname === "/api/state") {
            sendJson(response, 200, deployment);
            return;
        }

        if (
            request.method === "POST"
            && (requestUrl.pathname === "/api/deploy" || requestUrl.pathname === "/api/refresh")
        ) {
            const origin = request.headers.origin;
            const expectedOrigin = `http://127.0.0.1:${server.address().port}`;
            if (
                request.headers["x-lernstein-token"] !== csrfToken
                || (origin && origin !== expectedOrigin)
            ) {
                sendJson(response, 403, { message: "Diese Anfrage wurde nicht autorisiert." });
                return;
            }

            if (requestUrl.pathname === "/api/refresh") refreshDeployment();
            else beginDeployment();
            sendJson(response, 202, deployment);
            return;
        }

        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Not found");
    });

    return new Promise((resolve, reject) => {
        server.once("error", reject);
        server.listen(0, "127.0.0.1", () => {
            server.removeListener("error", reject);
            resolve({ server, url: `http://127.0.0.1:${server.address().port}/` });
        });
    });
}

const session = await joinSession({
    requestedEnvironmentVariables: ["GH_TOKEN"],
    canvases: {
        definitions: [
            createCanvas({
                id: "lernstein-deploy",
                displayName: "Lernstein veröffentlichen",
                description: "Starte den geprüften GitHub-Pages-Workflow für Lernstein auf main.",
                actions: [],
                open: async (context) => {
                    let entry = servers.get(context.instanceId);
                    if (!entry) {
                        entry = await startServer();
                        servers.set(context.instanceId, entry);
                    }
                    return { title: "Lernstein veröffentlichen", url: entry.url };
                },
                onClose: async (context) => {
                    const entry = servers.get(context.instanceId);
                    if (!entry) return;
                    servers.delete(context.instanceId);
                    await new Promise((resolve, reject) => {
                        entry.server.close((error) => error ? reject(error) : resolve());
                    });
                },
            }),
        ],
    },
});
