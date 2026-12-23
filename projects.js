// ─────────────────────────────────────────────────────────────
//  YOUR PROJECTS — edit this list to update the Work section.
//
//  title    Project name
//  summary  One or two sentences: what it is and what you did
//  stat     Optional short highlight, e.g. "44 tools"
//  tools    Short list shown as chips
//  image    Optional: a picture in the assets folder, e.g. "assets/servo-rig.jpg"
//  link     Optional: a repo or video URL
//  draft    true = only shown on your own PC, hidden on the live site.
//
//  Only share work you're allowed to show publicly.
// ─────────────────────────────────────────────────────────────
window.PROJECTS = [
  {
    title: "Altium Designer MCP",
    summary: "Lets Claude work inside Altium Designer: read schematics, build BOMs, trace nets, run ERC and DRC, place and route PCB parts, and generate outputs.",
    stat: "44 tools",
    tools: ["Python", "DelphiScript", "MCP"],
    link: "https://github.com/athunsunilkumar/altium-mcp"
  },
  {
    title: "SOLIDWORKS MCP",
    summary: "Lets Claude drive SOLIDWORKS through its COM API: read models, change dimensions and equations, sketch and extrude, and create drawings.",
    stat: "32 tools",
    tools: ["Python", "COM API", "MCP"],
    link: "https://github.com/athunsunilkumar/solidworks-mcp"
  },
  {
    title: "Arduino MCP",
    summary: "Lets Claude write, compile and upload Arduino sketches and read the serial monitor, using Arduino IDE 2's own boards and libraries.",
    stat: "22 tools",
    tools: ["Python", "arduino-cli", "MCP"],
    link: "https://github.com/athunsunilkumar/arduino-mcp"
  }
];
