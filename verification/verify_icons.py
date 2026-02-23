from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    try:
        page.goto("http://localhost:3000/auth/login")
        # Wait for some content to load
        page.wait_for_selector("form", timeout=10000)

        # Wait for icons to load. They are fetched asynchronously.
        # Iconify icons usually have class "iconify"
        # We can wait for at least one svg with class iconify or similar.
        # But let's just wait a bit and take a screenshot.
        page.wait_for_timeout(3000)

        page.screenshot(path="verification/login_page.png")

        # Check if there are any SVGs
        svgs = page.locator("svg").count()
        print(f"Found {svgs} SVGs on the page.")

    except Exception as e:
        print(f"Error: {e}")
    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)
