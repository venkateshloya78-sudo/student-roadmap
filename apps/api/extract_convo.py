import json
import re

with open('script_4.txt', 'r', encoding='utf-8') as f:
    s = f.read()

print('Length of script 4:', len(s))

# Find window.__remixContext or JSON data
# Often Remix has window.__remixContext = {...};
m = re.search(r'window\.__remixContext\s*=\s*(.*?);\s*</script>', s, re.DOTALL)
if not m:
    # try just finding {...}
    print("remixContext regex not direct, searching for JSON")
    # let's look for text or parts
    # Look for "parts" or "text" or "author"
    parts = re.findall(r'"parts"\s*:\s*\[(.*?)\]', s)
    print(f"Found {len(parts)} parts blocks")
    for i, p in enumerate(parts):
        print(f"--- Part {i} ---")
        print(p[:500])

# Let's search for "title": "..." or prompt text
prompts = re.findall(r'"content"\s*:\s*\{"content_type"\s*:\s*"text",\s*"parts"\s*:\s*\["(.*?)"\]', s)
print(f"Found {len(prompts)} content parts")
for i, p in enumerate(prompts):
    print(f"\n=== Prompt/Message {i} ===")
    print(p[:1000])

# Also search for any user text or assistant text
# Search for strings containing "roadmap", "dashboard", "career", etc.
lines = s.split('\n')
for line in lines:
    if 'AI-Powered Career Roadmap Dashboard' in line:
        print("Found title line:", line[:300])

# Let's write a cleaner search for all text keys in script 4
with open('extracted_texts.txt', 'w', encoding='utf-8') as out:
    # find all string values longer than 40 chars
    strings = re.findall(r'"([^"\\]*(?:\\.[^"\\]*)*)"', s)
    for string in strings:
        if len(string) > 50 and any(w in string.lower() for w in ['career', 'roadmap', 'dashboard', 'resume', 'feature', 'prompt', 'image', 'user', 'guidance']):
            # unescape
            try:
                unescaped = bytes(string, 'utf-8').decode('unicode_escape')
            except Exception:
                unescaped = string
            out.write(unescaped + '\n' + '='*50 + '\n')

print("Wrote extracted_texts.txt")
