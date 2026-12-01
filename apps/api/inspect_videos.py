import re

path = r'C:\Users\venkatesh\.gemini\antigravity\scratch\student-roadmap\apps\web\src\data\courseVideos.ts'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

m = re.findall(r'export const COMPREHENSIVE_COURSE_VIDEOS.*?=\s*\{([\s\S]*?)\n\};', text)
if m:
    keys = re.findall(r'^\s*["\']([a-z0-9-]+)["\']\s*:\s*\{', m[0], re.MULTILINE)
    print(f"Total keys in COMPREHENSIVE_COURSE_VIDEOS: {len(keys)}")
    for i, k in enumerate(keys, 1):
        print(f"  {i}. {k}")
