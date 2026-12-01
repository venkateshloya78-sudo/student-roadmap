import json
import re

with open(r'C:\Users\venkatesh\.gemini\antigravity\brain\d358cc14-c4bc-4337-9468-ec19bdc6d2e6\.system_generated\steps\688\content.md', 'r', encoding='utf-8') as f:
    text = f.read()

print('File length:', len(text))

# Search for JSON blobs in script tags
scripts = re.findall(r'<script[^>]*>(.*?)</script>', text, re.DOTALL)
print('Scripts count:', len(scripts))

for i, s in enumerate(scripts):
    if len(s) > 1000:
        print(f"Script {i} length: {len(s)}")
        # Check if contains conversation
        if 'chat' in s.lower() or 'message' in s.lower() or 'prompt' in s.lower() or 'roadmap' in s.lower():
            print(f"  Script {i} might contain conversation data")
            # find strings
            with open(f'script_{i}.txt', 'w', encoding='utf-8') as sf:
                sf.write(s)

# Also check for og:image URL
og_image = re.findall(r'property="og:image"\s+content="([^"]+)"', text)
if og_image:
    print('og:image:', og_image[0])
