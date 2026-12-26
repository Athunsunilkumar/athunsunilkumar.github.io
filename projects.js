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
//  hidden   true = not shown anywhere (kept here so it's easy to bring back).
//
//  Only share work you're allowed to show publicly.
// ─────────────────────────────────────────────────────────────
window.PROJECTS = [
  {
    title: "MCP",
    hidden: true,   // not shown on the site; delete this line to show it again
    summary: "Model Context Protocol servers that let Claude work directly inside the engineering software on a Windows PC: PCB design, 3D CAD and microcontroller firmware.",
    stat: "3 servers · 98 tools",
    tools: ["Python", "MCP", "DelphiScript", "COM API", "arduino-cli"],
    link: "https://github.com/athunsunilkumar/MCP",
    // Optional: sub-parts shown inside the card, each with its own link
    parts: [
      { name: "Altium Designer", text: "Schematics, BOMs, nets, ERC/DRC, PCB placement and outputs", stat: "44 tools", link: "https://github.com/athunsunilkumar/MCP/tree/main/altium-mcp" },
      { name: "SOLIDWORKS", text: "Models, dimensions, equations, sketches and drawings", stat: "32 tools", link: "https://github.com/athunsunilkumar/MCP/tree/main/solidworks-mcp" },
      { name: "Arduino", text: "Write, compile, upload and monitor sketches", stat: "22 tools", link: "https://github.com/athunsunilkumar/MCP/tree/main/arduino-mcp" }
    ]
  },
  {
    title: "Arduino Libraries",
    summary: "Arduino libraries for motion control and industrial hardware, built for ESP32 and Teensy.",
    stat: "2 libraries",
    tools: ["C++", "ESP32", "Teensy 4.x", "RS485", "Modbus ASCII", "CANopen"],
    link: "https://github.com/athunsunilkumar/Arduino-Libraries",
    parts: [
      { name: "delta_asda", text: "Delta ASDA-A2 servo drive control over RS485: position moves, read-back and sensor homing.", stat: "RS485", link: "https://github.com/athunsunilkumar/Arduino-Libraries/tree/main/delta_asda" },
      { name: "delta_asda_can", text: "Delta ASDA servo drive control over CANopen: sensor homing, speed and acceleration profiles, absolute position moves.", stat: "CAN", link: "https://github.com/athunsunilkumar/Arduino-Libraries/tree/main/delta_asda_can" }
    ]
  }
];
