import { test, expect } from "@playwright/test";

test("primary website analyzer flow", async ({ page }) => {
  await page.goto("/");

  const openButton = page.getByRole("button", {
    name: /open ai website analyzer/i,
  });

  await expect(openButton).toBeVisible();

  await openButton.click();

  const input = page.getByRole("textbox", {
    name: /website analysis message/i,
  });

  await expect(input).toBeVisible();

  await input.fill("Analyze https://example.com");

  const sendButton = page.getByRole("button", {
    name: /send message/i,
  });

  await expect(sendButton).toBeEnabled();

  await sendButton.click();

  await expect(input).toBeVisible();
});