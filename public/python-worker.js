const indexURL = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

self.onmessage = async ({ data: { code, stdin } }) => {
  let python;
  try {
    importScripts(indexURL + "pyodide.js");
    python = await loadPyodide({ indexURL });
  } catch {
    self.postMessage({ error: "Python could not load. Check your connection and try again." });
    return;
  }

  let stdout = "";
  let stderr = "";
  const input = stdin.replace(/\r\n/g, "\n").split("\n");
  if (input.at(-1) === "") input.pop();
  let line = 0;
  python.setStdin({ stdin: () => input[line++] });
  python.setStdout({ batched: (value) => { stdout = (stdout + value + "\n").slice(0, 50000); } });
  python.setStderr({ batched: (value) => { stderr = (stderr + value + "\n").slice(0, 50000); } });

  try {
    const result = await python.runPythonAsync(code);
    result?.destroy?.();
    self.postMessage({ ok: true, stdout, stderr });
  } catch (error) {
    self.postMessage({ ok: false, stdout, stderr: (stderr + String(error)).slice(0, 50000) });
  }
};
