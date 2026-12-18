import assert from "node:assert/strict";
import test from "node:test";

const { default: worker } = await import("../dist/server/index.js");
const routes = ["booking-journey", "membership", "rewards", "partner-referral", "declined-services", "feedback-system", "lifecycle-systems"];
const environment = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const context = { waitUntil() {}, passThroughOnException() {} };
const request = path => worker.fetch(new Request(`https://brandonlocke.co${path}`, { headers: { accept: "text/html" } }), environment, context);
const assertSocialPreview = html => {
  assert.match(html, /property="og:image" content="https:\/\/brandonlocke\.co\/social-preview-20261218\.png"/);
  assert.match(html, /name="twitter:image" content="https:\/\/brandonlocke\.co\/social-preview-20261218\.png"/);
  assert.doesNotMatch(html, /problems that resist the obvious answer/);
};

test("homepage renders the primary work and keeps supplementary cases discoverable", async () => {
  const response = await request("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assertSocialPreview(html);
  for (const slug of routes) assert.ok(html.includes(`/work/${slug}`));
  assert.match(html, /<details class="more-work">/);
  assert.doesNotMatch(html, /name="codex-preview"|Lifecycle Product Manager|I make the complex clear/);
  assert.match(html, /Consumer Product Manager at CarAdvise/);
  const projects = [...html.matchAll(/<article class="project project-([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(projects, ["booking-journey", "membership", "rewards"]);
  assert.match(html, /id="booking-demo"/);
  assert.match(html, /id="approach"/);
  assert.match(html, /Add a brake check/);
  assert.match(html, /Read the partner referral case/);
});

for (const slug of routes) {
  test(`${slug} renders contribution, evidence, and a route-specific canonical`, async () => {
    const response = await request(`/work/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assertSocialPreview(html);
    if (slug === "membership") {
      assert.match(html, /confirmed reservations per delivered invitation/);
      assert.match(html, /More people joined after the pop-up/);
      assert.match(html, /ILLUSTRATIVE CALCULATOR/);
      assert.match(html, /125/);
    }
    if (slug === "booking-journey") {
      assert.match(html, /Time taken/);
      assert.match(html, /Confirmation error/);
      assert.match(html, /Card saved/);
    }
    if (slug === "partner-referral") {
      assert.match(html, /Why am I picking a shop twice/);
      assert.match(html, /Shop link/);
      assert.match(html, /Shared link/);
      assert.match(html, /Add a brake check/);
      assert.match(html, /My recommendation/);
      assert.match(html, /three reasons a driver might leave/);
    }
    if (slug === "declined-services") {
      assert.match(html, /Should this reminder go out/);
      assert.match(html, /same repair, on the same car/);
      assert.doesNotMatch(html, /flow remained under manual control/);
    }
    if (slug === "feedback-system") {
      assert.match(html, /When would the survey arrive/);
      assert.match(html, /47%/);
      assert.doesNotMatch(html, /uses an interim timing anchor/);
    }
    if (slug === "lifecycle-systems") {
      assert.match(html, /What can we tell the driver/);
      assert.match(html, /325 template moves/);
    }
    const next = routes[(routes.indexOf(slug) + 1) % routes.length];
    assert.ok(html.match(/<footer class="case-footer wrap">[\s\S]*?<\/footer>/)?.[0].includes(`/work/${next}`));
    assert.match(html, /My contribution/);
    assert.match(html, /Evidence note/);
    const initialContent = html.match(/<header[^>]*id="overview"[^>]*>([\s\S]*?)<\/header>/)?.[1];
    assert.ok(initialContent, "case overview renders before the detailed evidence");
    assert.match(initialContent, /<figure[^>]*aria-label="[^"]*Interactive product demonstration/);
    assert.match(initialContent, /Portfolio reconstruction/);
    assert.match(html, new RegExp(`<a\\b(?=[^>]*href="/work/${slug}")(?=[^>]*aria-current="page")[^>]*>`));
    assert.ok(html.includes(`https://brandonlocke.co/work/${slug}`));
    assert.match(html, /<details class="artifact-details">/);
    assert.doesNotMatch(html, /CONFLT2025-|members\.ebay\.com|CARCARE10/);
  });
}

test("unknown case returns 404 with a useful route back", async () => {
  const response = await request("/work/does-not-exist");
  assert.equal(response.status, 404);
  const html = await response.text();
  assert.match(html, /Explore selected work/);
});
