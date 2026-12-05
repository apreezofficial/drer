const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

const exec = promisify(execFile);
const audioName = /\.(?:opus|mp3|m4a|wav|aac|flac|ogg|oga|wma|aiff?|amr|caf)$/i;

async function listAudio(directory, entries) {
  const files = await Promise.all(entries
    .filter((entry) => entry.isFile() && !entry.name.startsWith(".") && audioName.test(entry.name))
    .map(async ({ name }) => {
      const stat = await fs.lstat(path.join(directory, name)).catch(() => null);
      return stat?.isFile() ? { name, modified: stat.mtimeMs } : null;
    }));
  return files.filter(Boolean).sort((a, b) => b.modified - a.modified || a.name.localeCompare(b.name));
}

async function locateBinary(name) {
  for (const directory of ["/opt/homebrew/bin", "/usr/local/bin", "/usr/bin"]) {
    const file = path.join(directory, name);
    try {
      await fs.access(file, require("node:fs").constants.X_OK);
      return file;
    } catch {}
  }
  throw new Error(`Local transcription needs ${name}. Install it and try again.`);
}

async function transcribeAudio({ directory, name, model, signal }) {
  if (name !== path.basename(name) || !audioName.test(name))
    throw new Error("Choose a supported audio file.");
  const file = path.join(directory, name);
  const stat = await fs.lstat(file);
  if (!stat.isFile() || stat.size > 150 * 1024 * 1024)
    throw new Error("Choose a regular audio file smaller than 150 MB.");
  const [ffmpeg, whisper] = await Promise.all([locateBinary("ffmpeg"), locateBinary("whisper-cli")]);
  await fs.access(model).catch(() => {
    throw new Error("The local Whisper Base model is missing. Add ggml-base.bin to DRER’s models folder.");
  });

  const temporary = await fs.mkdtemp(path.join(os.tmpdir(), "drer-audio-"));
  const wav = path.join(temporary, "audio.wav");
  const output = path.join(temporary, "transcript");
  try {
    await exec(ffmpeg, [
      "-nostdin", "-hide_banner", "-loglevel", "error", "-protocol_whitelist", "file,pipe",
      "-i", file, "-map", "0:a:0", "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", wav,
    ], { timeout: 120000, signal }).catch((error) => {
      if (signal?.aborted) throw error;
      throw new Error("DRER couldn’t decode this audio file.");
    });
    await exec(whisper, ["-m", model, "-f", wav, "-l", "auto", "-np", "-otxt", "-of", output],
      { timeout: 600000, maxBuffer: 4 * 1024 * 1024, signal }).catch((error) => {
      if (signal?.aborted) throw error;
      throw new Error("Whisper couldn’t finish transcription on this Mac.");
    });
    const text = (await fs.readFile(output + ".txt", "utf8")).trim();
    return text || "No speech was detected.";
  } finally {
    await fs.rm(temporary, { recursive: true, force: true });
  }
}

module.exports = { listAudio, transcribeAudio };
