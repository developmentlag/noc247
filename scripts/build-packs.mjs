import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'downloads');
fs.mkdirSync(root, { recursive: true });

function pdfEscape(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function makePdf(lines) {
  const commands = ['BT', '/F1 11 Tf', '50 760 Td', '14 TL'];
  lines.forEach((line, index) => {
    const text = `(${pdfEscape(line.slice(0, 95))}) Tj`;
    commands.push(index === 0 ? text : `T* ${text}`);
  });
  commands.push('ET');
  const stream = commands.join('\n');
  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n',
    `4 0 obj << /Length ${Buffer.byteLength(stream)} >> stream\n${stream}\nendstream\nendobj\n`,
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n',
  ];
  let body = '%PDF-1.4\n';
  const offsets = [0];
  for (const object of objects) {
    offsets.push(Buffer.byteLength(body));
    body += object;
  }
  const start = Buffer.byteLength(body);
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  body += xref;
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;
  return Buffer.from(body);
}

function dos(date) {
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1),
    date: ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
  };
}

function zipStore(files) {
  const stamp = dos(new Date(2026, 10, 28, 12, 0, 0));
  const parts = [];
  const central = [];
  let offset = 0;
  for (const file of files) {
    const name = Buffer.from(file.name);
    const data = Buffer.from(file.data);
    const crc = zlib.crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(stamp.time, 10);
    local.writeUInt16LE(stamp.date, 12);
    local.writeUInt32LE(crc >>> 0, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    const record = Buffer.concat([local, name, data]);
    parts.push(record);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(stamp.time, 12);
    cen.writeUInt16LE(stamp.date, 14);
    cen.writeUInt32LE(crc >>> 0, 16);
    cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(name.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([cen, name]));
    offset += record.length;
  }
  const centralDir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralDir.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, centralDir, end]);
}

function docx(paragraphs) {
  const body = paragraphs
    .map((line) => `<w:p><w:r><w:t xml:space="preserve">${line.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</w:t></w:r></w:p>`)
    .join('');
  const document = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr/></w:body></w:document>`;
  return zipStore([
    {
      name: '[Content_Types].xml',
      data: `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`,
    },
    {
      name: '_rels/.rels',
      data: `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`,
    },
    { name: 'word/document.xml', data: document },
  ]);
}

const handoverPdf = [
  'NOC247 shift handover checklist',
  'Version 28 November 2026. Editable companion: CSV and DOCX.',
  'The filled example is fictional. It is not a client result.',
  '',
  'Fields: asset or customer reference, ticket, impact, priority,',
  'owner, actions, evidence, current state, next action and deadline,',
  'escalation contact, time zone, receiving acceptance.',
  '',
  'Rules: one owner. One next action. A time zone on every deadline.',
  'The receiver accepts in writing. Until then, the sender still owns it.',
  'Ending a shift does not close the ticket.',
];

const holidayPdf = [
  'NOC247 holiday change freeze',
  'Version 28 November 2026. Editable companion: CSV and DOCX.',
  'A freeze stops changes. It does not stop monitoring.',
  '',
  'Write start and end in local time. Name the time zone.',
  'Name who may approve an emergency change, and the fallback.',
  'Write the rollback before the change starts.',
  'Reopening is a named person and a time on the ticket.',
  '',
  'Fictional example: Northwind MSP, 24 Dec 17:00 to 27 Dec 08:00,',
  'Europe/London. Monitoring continues for the named servers.',
  'Northwind is not a NOC247 customer.',
];

const handoverTemplate = [
  'asset_or_customer,ticket,impact,priority,owner,actions,evidence,current_state,next_action,deadline,time_zone,escalation_contact,fallback_contact,receiving_acceptance',
  ',,,,,,,open,,,,,pending',
].join('\n');

const handoverExample = [
  'asset_or_customer,ticket,impact,priority,owner,actions,evidence,current_state,next_action,deadline,time_zone,escalation_contact,fallback_contact,receiving_acceptance',
  'Northwind FW-02,18421,Branch VPN down,P1 (name configured by the MSP),Night technician,Tunnel check; vendor status check,Monitor still critical,Down,Duty engineer confirms the circuit,08:15,Europe/London,Priya Shah called 02:10 no answer,Director answered 02:18 and approved waiting,pending',
].join('\n');

const approval = [
  'change_description,device,impact,approver,fallback,rollback,recovered_when,time_zone,decision,decision_time',
  ',,,,,,,Europe/London,,',
].join('\n');

const coverage = [
  'client_or_estate,start_local,end_local,time_zone,monitoring_continues,changes_allowed,emergency_approver,reopen_owner,reopen_time',
  'Northwind example,2026-12-24 17:00,2026-12-27 08:00,Europe/London,yes,emergency only,Priya Shah (fictional),Morning engineer (fictional),2026-12-27 08:00',
].join('\n');

const p1 = [
  'priority,impact_rule,board,status_while_we_work,status_when_waiting,primary_contact,fallback_contact,permitted_action,not_permitted,time_zone',
  'P1,Severe business impact on an in-scope device. A failed backup is not automatically P1.,(your board),(example: In progress),(example: Waiting on MSP),,,Named check or script on the runbook,Reboot or restore without the named approver,',
].join('\n');

const files = {
  'shift-handover.pdf': makePdf(handoverPdf),
  'holiday-change-freeze.pdf': makePdf(holidayPdf),
  'shift-handover-template.csv': handoverTemplate,
  'shift-handover-example.csv': handoverExample,
  'holiday-freeze-approval-matrix.csv': approval,
  'holiday-freeze-coverage-worksheet.csv': coverage,
  'connectwise-p1-escalation-matrix.csv': p1,
  'shift-handover.docx': docx([
    'NOC247 shift handover. Version 28 November 2026.',
    'Fictional examples are labelled. They are not client results.',
    'Asset or customer reference:',
    'Ticket:',
    'Impact:',
    'Priority:',
    'Owner:',
    'Actions:',
    'Evidence:',
    'Current state:',
    'Next action and deadline:',
    'Time zone:',
    'Escalation contact and fallback:',
    'Receiving acceptance (name and time):',
  ]),
  'holiday-change-freeze.docx': docx([
    'NOC247 holiday change freeze. Version 28 November 2026.',
    'A freeze stops changes. Monitoring continues.',
    'Scope:',
    'Start and end, with time zone:',
    'What monitoring continues:',
    'Changes still allowed:',
    'Emergency approver and fallback:',
    'Rollback:',
    'How recovery is checked:',
    'On-call contacts for these dates:',
    'Who reopens the freeze, and when:',
  ]),
};

for (const [name, data] of Object.entries(files)) {
  fs.writeFileSync(path.join(root, name), data);
  console.log(name, Buffer.byteLength(data));
}
