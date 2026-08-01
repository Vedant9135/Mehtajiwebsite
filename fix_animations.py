import os
import re

files = [
    "/Users/vedant/Desktop/mahetaji/website/pages/Download.tsx",
    "/Users/vedant/Desktop/mahetaji/website/pages/Changelog.tsx",
    "/Users/vedant/Desktop/mahetaji/website/pages/Documentation.tsx",
    "/Users/vedant/Desktop/mahetaji/website/pages/FeaturesPage.tsx",
    "/Users/vedant/Desktop/mahetaji/website/pages/FeatureDetail.tsx"
]

for fpath in files:
    if os.path.exists(fpath):
        with open(fpath, "r") as f:
            content = f.read()
            
        content = content.replace("whileInView=", "animate=")
            
        with open(fpath, "w") as f:
            f.write(content)

print("Done fixing animations")
