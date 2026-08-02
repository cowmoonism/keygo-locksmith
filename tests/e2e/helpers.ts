import type { Page } from "@playwright/test";

export async function mockTurnstile(page: Page): Promise<void> {
  await page.route("https://challenges.cloudflare.com/turnstile/v0/api.js**", async (route) => {
    await route.fulfill({
      contentType: "application/javascript",
      body: `window.turnstile={render:function(container,options){container.innerHTML='<div data-testid="turnstile-ready">Security check complete</div>';setTimeout(function(){options.callback('e2e-turnstile-token')},0);return 'e2e-widget'},reset:function(){},remove:function(){}};`,
    });
  });
}
