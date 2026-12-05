const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const exec = promisify(execFile);

const recipientPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const composeRequest = /\b(?:send|compose|draft|write|email)\b.*\b(?:email|e-mail|mail|message|something|soemthing|to)\b/i;

function mailTurn(question, pending) {
  const match = question.match(/\bto\s+([^\s,;]+@[^\s,;]+?)(?=[.!?]?(?:\s|$))/i);
  if (!pending && !composeRequest.test(question) &&
      !/^send (?:the )?(?:email|mail|message)(?: now)?[.!]?$/i.test(question))
    return null;

  if (pending && !match && !composeRequest.test(question) &&
      !/^(?:subject|body)\s*:|\btest (?:message|email|mail)\b/i.test(question) &&
      !recipientPattern.test(question.trim()))
    return null;

  const to = match?.[1] || (recipientPattern.test(question.trim()) ? question.trim() : pending?.to);
  if (!to || !recipientPattern.test(to))
    return { text: "Who should receive the email? Give me one email address." , draft: pending || {} };

  const subject = question.match(/\bsubject\s*:\s*([^\n]+?)(?=\s+body\s*:|\n|$)/i)?.[1]?.trim() || pending?.subject;
  const body = question.match(/\bbody\s*:\s*([\s\S]+)/i)?.[1]?.trim() || pending?.body;
  const test = /\btest (?:message|email|mail)\b/i.test(question);
  const draft = {
    to,
    subject: subject || (test ? "Test message from DRER" : ""),
    body: body || (test ? "Hi, this is a test message sent with DRER." : ""),
  };
  if (!draft.subject || !draft.body)
    return {
      text: `I have ${to}. Reply with “Subject: … Body: …” or say “any test message works.”`,
      draft,
    };
  return { draft, ready: true };
}

const sendScript = `
on run argv
  set recipientAddress to item 1 of argv
  set messageSubject to item 2 of argv
  set messageBody to item 3 of argv
  tell application "Mail"
    set outgoing to make new outgoing message with properties {subject:messageSubject, content:messageBody, visible:true}
    tell outgoing
      make new to recipient at end of to recipients with properties {address:recipientAddress}
    end tell
    if not (send outgoing) then error "Mail did not accept this message."
  end tell
end run
`;

async function sendMail({ to, subject, body }) {
  if (process.platform !== "darwin") throw new Error("Sending through Apple Mail requires macOS.");
  if (!recipientPattern.test(to) || !subject || !body) throw new Error("The email draft is incomplete.");
  await exec("/usr/bin/osascript", ["-e", sendScript, to, subject, body], { timeout: 60000 });
  return { text: `Apple Mail accepted the message to ${to} for sending.` };
}

module.exports = { mailTurn, sendMail };
