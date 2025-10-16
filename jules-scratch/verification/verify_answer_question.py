from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("http://localhost:3000")

    page.get_by_placeholder("Ask a question...").fill("What is the meaning of life?")
    page.get_by_role("button", name="Get Answer").click()

    expect(page.get_by_text("The answer to \"What is the meaning of life?\" is \"42\".")).to_be_visible()

    page.screenshot(path="jules-scratch/verification/verification.png")
    browser.close()

with sync_playwright() as playwright:
    run(playwright)