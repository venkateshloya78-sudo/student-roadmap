import re
from html import unescape

with open(r'C:\Users\venkatesh\.gemini\antigravity\brain\d358cc14-c4bc-4337-9468-ec19bdc6d2e6\.system_generated\steps\688\content.md', 'r', encoding='utf-8') as f:
    html = f.read()

# Remove style and script tags
cleaned = re.sub(r'<style[^>]*>.*?</style>', '', html, flags=re.DOTALL)
cleaned = re.sub(r'<script[^>]*>.*?</script>', '', cleaned, flags=re.DOTALL)
cleaned = re.sub(r'<svg[^>]*>.*?</svg>', '', cleaned, flags=re.DOTALL)

# Extract visible text
text = re.sub(r'<[^>]+>', ' ', cleaned)
text = unescape(text)
text = re.sub(r'\s+', ' ', text).strip()

print("Visible text length:", len(text))
print("Visible text sample (first 1000 chars):")
print(text[:1000])

with open('visible_text.txt', 'w', encoding='utf-8') as f:
    f.write(text)

# Also check for images or any other payload
img_srcs = re.findall(r'<img[^>]+src="([^">]+)"', html)
print("Found img srcs:", img_srcs)
