const repository = "wasserfall-matrix/Lernstein";
const workflow = "pages.yml";
const branch = "main";
const tokens = [
    process.env.GH_TOKEN,
    process.env.COPILOT_GH_ACCOUNT_github_2E_com_wasserfall_2D_matrix,
].filter((token, index, available) => token && available.indexOf(token) === index);

if (tokens.length === 0) {
    throw new Error("Copilot did not provide GH_TOKEN or the wasserfall-matrix account token to the Run script.");
}

const endpoint = `https://api.github.com/repos/${repository}/actions/workflows/${workflow}/dispatches`;
let response;
for (const token of tokens) {
    response = await fetch(endpoint, {
        method: "POST",
        redirect: "error",
        headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            "X-GitHub-Api-Version": "2022-11-28",
        },
        body: JSON.stringify({ ref: branch }),
    });
    if (response.ok || (response.status !== 401 && response.status !== 403)) break;
}

if (!response.ok) {
    const body = await response.text();
    let detail = body;
    try {
        detail = JSON.parse(body).message || body;
    } catch {
        // Keep the response text when GitHub returns a non-JSON error.
    }
    throw new Error(`GitHub rejected the Pages workflow request (${response.status}): ${detail.slice(0, 300)}`);
}

console.log(`Pages deployment started for ${branch}: https://github.com/${repository}/actions/workflows/${workflow}`);
