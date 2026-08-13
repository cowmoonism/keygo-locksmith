import type { Page } from "@playwright/test";

export async function mockTurnstile(page: Page): Promise<void> {
  await page.route("https://challenges.cloudflare.com/turnstile/v0/api.js**", async (route) => {
    await route.fulfill({
      contentType: "application/javascript",
      body: `window.turnstile={render:function(container,options){var compact=options.size==='compact';container.innerHTML='<div data-testid="turnstile-ready" data-size="'+options.size+'" style="box-sizing:border-box;width:'+(compact?'150px':'100%')+';min-width:'+(compact?'150px':'300px')+';height:'+(compact?'140px':'65px')+';display:flex;align-items:center">Security check complete</div>';setTimeout(function(){options.callback('e2e-turnstile-token')},0);return 'e2e-widget'},reset:function(){},remove:function(){}};`,
    });
  });
}
