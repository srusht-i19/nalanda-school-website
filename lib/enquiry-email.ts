// Builds the enquiry email (subject, plain text and HTML) sent to the school.
// The HTML uses tables and inline styles because email apps ignore most CSS.

export type Enquiry = {
  variant: "admission" | "contact";
  source: string;
  parentName: string;
  childName: string;
  stage: string;
  phone: string;
  email: string;
  message: string;
};

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

export function buildEnquiryEmail(
  e: Enquiry,
  schoolName: string,
  when: Date = new Date(),
) {
  const isAdmission = e.variant === "admission";
  const title = isAdmission ? "New admission enquiry" : "New contact message";
  const subject = `${title} from ${schoolName} website (${e.source})`;
  const time =
    when.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    }) + " IST";

  const rows: [string, string, string?][] = [
    ["Parent's name", e.parentName],
    ...(isAdmission
      ? ([
          ["Child's name", e.childName],
          ["Stage applying for", e.stage],
        ] as [string, string][])
      : []),
    ["Mobile number", e.phone, `tel:${e.phone}`],
    ["Email", e.email, e.email ? `mailto:${e.email}` : undefined],
  ];
  const shown = rows.filter(([, v]) => v);

  const text = [
    title.toUpperCase(),
    schoolName,
    "",
    ...shown.map(([k, v]) => `${k}: ${v}`),
    ...(e.message ? ["", "Message:", e.message] : []),
    "",
    `Sent from: ${e.source}`,
    `Received: ${time}`,
  ].join("\n");

  const detailRows = shown
    .map(([k, v, href], i) => {
      const value = href
        ? `<a href="${esc(href)}" style="color:#157347;text-decoration:none;font-weight:600;">${esc(v)}</a>`
        : esc(v);
      const border =
        i === shown.length - 1 ? "" : "border-bottom:1px solid #e7e2d6;";
      return `<tr>
        <td style="padding:12px 0;${border}width:38%;font-size:13px;color:#6b7a70;vertical-align:top;">${esc(k)}</td>
        <td style="padding:12px 0;${border}font-size:15px;color:#13261b;font-weight:600;vertical-align:top;">${value}</td>
      </tr>`;
    })
    .join("");

  const messageBlock = e.message
    ? `<tr><td style="padding:8px 32px 0 32px;">
        <p style="margin:0 0 8px 0;font-size:13px;color:#6b7a70;">Message</p>
        <div style="background:#f7efdf;border-left:4px solid #e9b44c;border-radius:6px;padding:14px 16px;font-size:15px;line-height:1.6;color:#13261b;white-space:pre-wrap;">${esc(e.message)}</div>
      </td></tr>`
    : "";

  const callButton = `<a href="tel:${esc(e.phone)}" style="display:inline-block;background:#013c1c;color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:12px 26px;border-radius:999px;">Call ${esc(e.parentName)}</a>`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f1ece0;font-family:Arial,Helvetica,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(e.parentName)} (${esc(e.phone)}) sent a new ${isAdmission ? "admission enquiry" : "message"} from the website.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1ece0;">
<tr><td align="center" style="padding:24px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(1,60,28,0.12);">
    <tr><td style="background:#013c1c;padding:26px 32px;">
      <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:700;color:#ffffff;">${esc(schoolName)}</p>
      <p style="margin:6px 0 0 0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#e9b44c;">Website enquiry</p>
    </td></tr>
    <tr><td style="height:4px;background:#e9b44c;font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr><td style="padding:28px 32px 8px 32px;">
      <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:24px;color:#013c1c;">${esc(title)}</h1>
      <p style="margin:6px 0 0 0;font-size:14px;color:#6b7a70;">Received ${esc(time)}</p>
    </td></tr>
    <tr><td style="padding:12px 32px 8px 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${detailRows}</table>
    </td></tr>
    ${messageBlock}
    <tr><td align="center" style="padding:28px 32px 8px 32px;">${callButton}</td></tr>
    <tr><td style="padding:24px 32px 28px 32px;">
      <p style="margin:0;font-size:12px;line-height:1.6;color:#8a968e;text-align:center;">Sent from: ${esc(e.source)}${e.email ? "<br>Press Reply to answer this person directly." : ""}</p>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}
