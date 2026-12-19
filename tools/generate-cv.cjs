// Generate the one-page CV with Node.js. No external packages are required.
const fs = require("node:fs");
const path = require("node:path");
const output = path.join(__dirname, "../assets/documents/mave-m-ancog-cv.pdf");
const H = 842;
const navy = "0.094 0.141 0.239";
const purple = "0.38 0.28 0.55";
const muted = "0.28 0.33 0.42";
const lavender = "0.80 0.72 0.94";
const commands = [];
const annotations = [];
const escape = s => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
function rect(x, top, w, h, color) {
  commands.push(`${color} rg ${x} ${H-top-h} ${w} ${h} re f`);
}
function text(x, top, value, size = 10, font = "F1", color = navy) {
  commands.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${H-top} Tm (${escape(value)}) Tj ET`);
}
function heading(top, label) {
  text(42, top, label.toUpperCase(), 10, "F2", purple);
  rect(42, top + 7, 511, 0.7, "0.86 0.83 0.93");
}
function link(x, top, width, url) {
  annotations.push(`<< /Type /Annot /Subtype /Link /Rect [${x} ${H-top-3} ${x+width} ${H-top+10}] /Border [0 0 0] /A << /S /URI /URI (${escape(url)}) >> >>`);
}

rect(0, 0, 595, 145, navy);
rect(42, 28, 32, 3, lavender);
text(42, 66, "Mave M. Ancog", 30, "F2", "1 1 1");
text(42, 89, "BSIT Student  |  Third Year", 13, "F1", lavender);
text(42, 112, "mabime1112@gmail.com", 10, "F1", "1 1 1");
link(42, 112, 120, "mailto:mabime1112@gmail.com");
text(190, 112, "github.com/maveancog-dtchkd", 10, "F1", "1 1 1");
link(190, 112, 160, "https://github.com/maveancog-dtchkd");
text(42, 131, "maveancog-dtchkd.github.io/personal-portfolio/", 10, "F1", "1 1 1");
link(42, 131, 240, "https://maveancog-dtchkd.github.io/personal-portfolio/");

heading(174, "Career Objective");
text(42, 196, "Third-year BSIT student seeking an internship to apply programming and database skills,", 10.5);
text(42, 211, "contribute to software projects, and continue learning through hands-on development.", 10.5);
heading(242, "Educational Background");
text(42, 265, "Davao Oriental State University (DOrSU)", 12, "F2");
text(42, 282, "Bachelor of Science in Information Technology (BSIT)  |  Third Year", 10.5, "F1", muted);
heading(313, "Technical Skills");
const skills = [
  ["Programming", "Java, PHP, JavaScript, Python, HTML, CSS"],
  ["Database", "MySQL"],
  ["Tools", "Visual Studio Code, Git, GitHub, XAMPP, Postman, Arduino"],
  ["Concepts", "OOP, MVC, CRUD, REST API integration, database management, design patterns"]
];
skills.forEach(([label, value], i) => {
  const y = 337 + i * 19;
  text(42, y, label, 10, "F2");
  text(120, y, value, 10, "F1", muted);
});
heading(425, "Selected Academic Projects");
const projects = [
  ["Barangay Health Center Management System", "Java, Java Swing, MySQL", "Designed to manage patient records, appointments, staff and billing."],
  ["TaskFlow API", "PHP, JavaScript, MySQL", "Task management website demonstrating API integration between front and back ends."],
  ["Task Management System", "PHP, MySQL, MVC", "Full-stack task management application using structured MVC architecture."],
  ["Arduino Motion Detection System", "Arduino UNO R4 WiFi, PIR sensor, RGB LED, buzzer", "Arduino project using motion sensing with visual and audio indicators."],
  ["Weather Monitoring System", "Arduino, DHT11, OLED", "Experimental project combining weather sensor readings with an OLED display."]
];
projects.forEach(([name, tech, description], i) => {
  const y = 451 + i * 55;
  text(42, y, name, 11, "F2");
  text(42, y + 15, tech, 9.5, "F1", purple);
  text(42, y + 29, description, 10, "F1", muted);
});
heading(750, "Interests");
text(42, 773, "Exploring technology, programming, creative IT projects, movies, animation and K-dramas.", 10.5);
rect(42, 802, 511, 1, lavender);

const stream = commands.join("\n");
const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R /Annots [${annotations.map((_, i) => `${7+i} 0 R`).join(" ")}] >>`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ...annotations
];
let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i+1} 0 obj\n${obj}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
offsets.slice(1).forEach(n => { pdf += `${String(n).padStart(10, "0")} 00000 n \n`; });
pdf += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
fs.writeFileSync(output, pdf);
console.log(output);
