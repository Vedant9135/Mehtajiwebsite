import os
import re

files = [
    "/Users/vedant/Desktop/mahetaji/website/pages/Download.tsx",
    "/Users/vedant/Desktop/mahetaji/website/pages/Changelog.tsx",
    "/Users/vedant/Desktop/mahetaji/website/pages/Documentation.tsx",
    "/Users/vedant/Desktop/mahetaji/website/pages/FeatureDetail.tsx"
]

replacements = {
    r"bg-slate-950": "bg-gray-50",
    r"text-white": "text-odoo-text",
    r"text-slate-400": "text-gray-600",
    r"text-slate-300": "text-gray-700",
    r"text-slate-500": "text-gray-500",
    r"bg-indigo-600/15": "bg-odoo-teal/10",
    r"bg-slate-800/40": "bg-white",
    r"bg-slate-800/60": "bg-gray-100",
    r"bg-slate-800/30": "bg-white",
    r"bg-slate-800/20": "bg-gray-50",
    r"bg-slate-800": "bg-white",
    r"border-slate-700/50": "border-gray-200 shadow-sm",
    r"border-slate-700": "border-gray-200",
    r"border-slate-800": "border-gray-100",
    r"bg-indigo-500/10": "bg-odoo-teal/10",
    r"border-indigo-500/20": "border-odoo-teal/20",
    r"border-indigo-500/30": "border-odoo-teal/30",
    r"border-indigo-500/40": "border-odoo-teal/40",
    r"text-indigo-400": "text-odoo-teal",
    r"bg-indigo-600/30": "bg-odoo-teal/10",
    r"text-indigo-300": "text-odoo-teal",
    r"bg-slate-900/40": "bg-white shadow-sm",
    r"bg-slate-700/50": "bg-gray-100",
    r"bg-slate-700": "bg-gray-200",
    r"bg-indigo-900/10": "bg-odoo-teal/5",
    r"bg-indigo-600": "bg-odoo-teal",
    r"hover:bg-indigo-500": "hover:bg-odoo-teal/90",
    r"text-slate-600": "text-gray-400",
    r"hover:bg-slate-800/30": "hover:bg-gray-50",
    r"hover:bg-slate-800/50": "hover:bg-gray-50",
    r"hover:bg-slate-800/60": "hover:bg-gray-50",
    r"from-indigo-400 to-cyan-400": "from-odoo-teal to-teal-400",
    r"bg-gradient-to-r from-indigo-900/40 to-slate-800/60": "bg-gray-50",
    r"bg-gradient-to-r from-indigo-900/30 to-slate-800/50": "bg-gray-50",
    r"ring-indigo-500/10": "ring-odoo-teal/10",
    r"bg-indigo-500": "bg-odoo-teal",
    r"shadow-indigo-500/20": "shadow-teal-900/10",
    r"max-w-[a-z0-9]+ mx-auto px-4 sm:px-6 lg:px-8": "w-full px-4 sm:px-8 lg:px-20 xl:px-32",
}

for fpath in files:
    if os.path.exists(fpath):
        with open(fpath, "r") as f:
            content = f.read()
            
        for old, new in replacements.items():
            content = re.sub(old, new, content)
            
        with open(fpath, "w") as f:
            f.write(content)

print("Done")
