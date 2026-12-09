export function matchProviders(request, providers) {
  return providers
    .filter((p) => p.trade === request.category || request.category === "General Repairs")
    .map((p) => {
      const reasons = [];
      let score = 50;
      reasons.push(`Specialises in ${p.trade.toLowerCase()}`);
      if (p.area === request.location) {
        score += 25;
        reasons.push(`Works in ${p.area}`);
      } else {
        score += 5;
        reasons.push(`Covers ${request.location} from ${p.area}`);
      }
      score += p.rating * 4;
      reasons.push(`${p.rating.toFixed(1)}★ from ${p.jobs} jobs`);
      if (p.verified) {
        score += 5;
        reasons.push("ID and trade verified");
      }
      reasons.push(`Available ${String(request.availability || "this week").toLowerCase()}`);
      return { provider: p, score: Math.round(score), reasons };
    })
    .sort((a, b) => b.score - a.score);
}

export function demoProviderId() {
  return "p_tunde";
}
