import urllib.request

url = "https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmFkMTAzZGU5MTM0ODE5MThhZThjNTg0YmUwMGU5NzY6c2VkaW1lbnQ6Ly83NjcwMDQ1ODdmOTE0NmUjZmlsZV8wMDAwMDAwMDNhODA4MjExOWUxYTEyZjllZGJiNjRhNiN1bmZ1cmwiLCJnaXptb19pZCI6bnVsbCwid2lkIjpudWxsLCJvaWQiOm51bGwsInNpZCI6bnVsbCwiY3MiOm51bGwsImZuIjpudWxsLCJjZCI6bnVsbCwidHMiOiIyMDc0MSIsInAiOiJweWkiLCJjaWQiOiIxIiwic2lnIjoiYmIxYjg0NmY0M2M0NjMyOWRmNDMyMjRkOWU2MDVkOGMzZTgzNzk3ZmNmYzczNDkxZGVkMTQyMWQ4ZjVkODIxNiIsInYiOiIwIiwiY2RuIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9"
dest = r"C:\Users\venkatesh\.gemini\antigravity\brain\d358cc14-c4bc-4337-9468-ec19bdc6d2e6\shared_dashboard_image.webp"

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

req = urllib.request.Request(url, headers=headers)
try:
    with urllib.request.urlopen(req) as response:
        data = response.read()
        print(f"Downloaded {len(data)} bytes, Content-Type: {response.headers.get('Content-Type')}")
        with open(dest, "wb") as f:
            f.write(data)
        print("Saved to:", dest)
except Exception as e:
    print("Download error:", e)
