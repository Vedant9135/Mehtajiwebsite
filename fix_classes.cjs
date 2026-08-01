const fs = require("fs");
const path = require("path");

const dirs = ["pages", "components"];
const basePath = "/Users/vedant/Desktop/mahetaji/website";

const replaceMap = {
  "bg-white": "dark:bg-slate-900",
  "bg-gray-50": "dark:bg-slate-800",
  "bg-slate-50": "dark:bg-slate-800",
  "bg-slate-50/50": "dark:bg-slate-800/50",
  "bg-gray-100": "dark:bg-slate-800",
  "bg-gray-200": "dark:bg-slate-700",
  "bg-odoo-bg": "dark:bg-slate-900",
  "text-gray-900": "dark:text-white",
  "text-gray-800": "dark:text-slate-100",
  "text-slate-900": "dark:text-white",
  "text-gray-700": "dark:text-slate-200",
  "text-gray-600": "dark:text-slate-300",
  "text-gray-500": "dark:text-slate-400",
  "text-odoo-text": "dark:text-white",
  "border-gray-100": "dark:border-slate-700",
  "border-gray-200": "dark:border-slate-700",
  "border-white": "dark:border-slate-700",
  "border-gray-300": "dark:border-slate-600",
  "bg-white/60": "dark:bg-slate-900/60",
  "bg-white/40": "dark:bg-slate-900/40"
};

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith(".tsx")) {
      let content = fs.readFileSync(fullPath, "utf8");
      let changed = false;
      for (const [light, dark] of Object.entries(replaceMap)) {
        // Find light class that is NOT already followed by its dark variant in the same string
        // We match word boundaries or quotes. Since class names have hyphens, we use a regex that handles it.
        const escapedLight = light.replace(/\//g, "\\/");
        const regex = new RegExp(`(?<=[\\s"'\\\`])${escapedLight}(?=[\\s"'\\\`])`, "g");
        
        content = content.replace(regex, (match) => {
          changed = true;
          return `${match} ${dark}`;
        });
      }
      
      // Prevent duplicating dark classes if script is run multiple times
      content = content.replace(/(dark:[a-zA-Z0-9\-\/]+)(\s+)\1/g, "$1");

      if (changed) {
        fs.writeFileSync(fullPath, content);
        console.log("Updated", fullPath);
      }
    }
  }
}

dirs.forEach(d => processDir(path.join(basePath, d)));
console.log("Done");
