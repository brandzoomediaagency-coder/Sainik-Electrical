# Government Solar Subsidy — Research Record

Research date: 2026-12-10. This file is the source-of-truth audit trail behind
`src/config/solarSubsidies.ts` and `src/config/vendorCredentials.ts`. Update it
whenever a figure in those files changes, and re-verify before raising the
`verificationStatus` of any scheme.

Research method: web search against official and secondary sources. No direct
fetch of primary PDF/gazette text was possible for the state schemes in this
pass (search tooling returned secondary summaries, not the raw documents) —
this is called out explicitly below wherever it applies, and nothing is
marked `verified` unless an official-domain source was directly identified.

---

## 1. Central Government — PM Surya Ghar: Muft Bijli Yojana (CFA)

- **Authority**: Ministry of New and Renewable Energy (MNRE)
- **Rate**: ₹30,000/kW for the first 2 kW; ₹18,000 for the 3rd kW; capped at ₹78,000 total.
- **Applicable DISCOMs**: All, nationally.
- **Eligibility**: Individual residential consumers. (RWA/GHS follow separate CFA rules not modeled in this calculator.)
- **Source**: [MNRE — PM-Surya Ghar CFA Guidelines (PDF)](https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf), [pmsuryaghar.gov.in](https://pmsuryaghar.gov.in/)
- **Verification status**: **Verified** — figure matched directly against an official MNRE-hosted PDF.
- **Verification date**: 2026-12-10
- **Ambiguity**: None identified for the standard-category rate used here. Note: special-category states/UTs reportedly receive a higher rate (₹33,000/kW first 2kW, ₹19,800 for 3rd kW) — not applicable to West Bengal, Uttar Pradesh or Bihar, so not implemented.

## 2. Uttar Pradesh (Mau branch) — UPNEDA state top-up

- **Authority**: UPNEDA (Uttar Pradesh New and Renewable Energy Development Agency)
- **Rate**: ₹15,000/kW, capped at ₹30,000 per residential consumer, in addition to central CFA.
- **Applicable DISCOM**: PuVVNL (for the Mau service area; must be confirmed per customer against their actual bill).
- **Source**: [UPNEDA](https://www.upneda.org.in/), [UPNEDA Solar Rooftop Portal](https://www.upnedasolarrooftopportal.com/)
- **Verification status**: **Partially verified** — rate and cap are consistent across multiple independent secondary sources (commercial solar advisory sites), but the primary UPNEDA circular text was not directly retrieved in this pass.
- **Verification date**: 2026-12-10
- **Ambiguity**: None in the figure itself; the primary circular should still be pulled and cited directly before this is promoted to "verified."

## 3. Bihar (Siwan branch) — State financial assistance

- **Authority**: Bihar Energy Department / State Cabinet
- **Rate**: ₹10,000/kW, capped at ₹20,000 per consumer, Consumer-Owned (CAPEX) residential only — not RESCO/ULA.
- **Applicable DISCOM**: NBPDCL (for the Siwan service area; confirm per customer).
- **Source**: [Bihar e-Gazette](https://egazette.bihar.gov.in/), [NBPDCL](https://nbpdcl.co.in/)
- **Verification status**: **Partially verified** — rate (₹10,000/kW, max ₹20,000) and the CAPEX-only condition are corroborated by independent news reporting (energetica-india.net, patnapress.com, karmactive.com) describing a Bihar Cabinet decision.
- **Verification date**: 2026-12-10
- **Ambiguity — DATE DISCREPANCY**: The build brief references "Gazette resolution dated 14 August 2026, published 17 August 2026." Independent reporting found during this research instead describes **Bihar Cabinet approval on 12 August 2026**, with the scheme reportedly launched in September 2026. The rate/cap figures match across both framings, but **the exact gazette number and date should be confirmed against the primary egazette.bihar.gov.in publication** before being quoted in any formal/legal context. Also reported: ~₹1,000 crore budget allocation for one year, and a scheme beneficiary cap widely cited as up to 5 lakh residential beneficiaries — this cap is not independently re-verified here beyond secondary reporting.

## 4. West Bengal (Kolkata/Maheshtala branch) — SC/ST top-up

- **Authority**: West Bengal Power Department / WBSEDCL (nodal agency, including CESC/IPCL licensed areas)
- **Reference**: Power Department Order No. 1406, dated 03 September 2026 (as supplied in the build brief; a companion "Order No. 1405 (SOP Guidelines)" was also referenced in secondary search results but not independently reviewed).
- **Rate used in this build**: ₹5,000/kW, capped at ₹15,000, for eligible SC/ST domestic consumers — combining with central CFA to a displayed cap of ₹93,000 for 3kW+.
- **Verification status**: **UNVERIFIED — conflicting secondary interpretation found.**
- **Verification date**: 2026-12-10
- **Ambiguity — MATERIAL, UNRESOLVED**: Independent secondary sources (e.g. sealixenergies.in, consistently across two separate search queries) describe Order 1406 differently: a **universal** ₹5,000/kW (max ₹15,000) top-up for **all** domestic consumers, with SC/ST households receiving a **further, separate** ₹15,000 on top of that — yielding a combined SC/ST total nearer **₹1,08,000** for a 3kW+ system, not ₹93,000. The primary order/SOP PDF text was not directly retrieved during this research pass, so this discrepancy is **not resolved**. This build deliberately displays the **lower, brief-supplied figure (₹93,000)** as the more conservative estimate, to avoid overpromising a customer-facing subsidy amount. **Action required**: obtain and read the actual Order No. 1406 (and 1405) text from WBSEDCL/the WB Power Department before either (a) confirming ₹93,000 is correct, or (b) updating the figure to reflect a universal + SC/ST-specific stacked structure.
- For all other (non-SC/ST) residential consumers, only the central CFA (up to ₹78,000) is shown — no general WB top-up is displayed, pending resolution of the ambiguity above. If the "universal top-up for everyone" reading turns out to be correct, non-SC/ST West Bengal residents are also under-represented in the current calculator and the config should be updated accordingly.

## 5. ARK Solar and Electricals — Vendor Registration Verification

Self-reported in the original business questionnaire: "MNRE EMPANELLED, DISCOM CESC, WBSEDCL, NBPDCL, PUVVNL." No certificate, registration number, or ID was supplied alongside this claim.

Checks performed:
- Searched the MNRE National Portal for Rooftop Solar vendor list API (`api.solarrooftop.gov.in/VendorList/statewiseVendor`) and general web search for "ARK Solar and Electricals" alongside CESC/WBSEDCL empanelment — **no matching listing found**.
- Searched for WBSEDCL's public vendor registration process/portal (`vendorapp.wbsedcl.in`) — confirms the registration mechanism exists and is self-service (GST/PAN/email/phone), but does not confirm ARK's specific status one way or the other.
- No equivalent check was possible for CESC, NBPDCL or PUVVNL vendor lists within this research pass (no public, searchable directory surfaced for these).

**Conclusion**: Every entry in `src/config/vendorCredentials.ts` is marked `pending_verification`. **No "Registered Vendor" or "Empanelled" badge is displayed anywhere on the website.** `GovernmentSchemeTrust.tsx` only ever shows the neutral "Government Scheme Assistance" framing until this changes.

**What would resolve this**: the business supplying (a) the actual MNRE empanelment certificate/ID, and/or (b) a screenshot or reference number confirming an active listing on the relevant DISCOM vendor portal(s).

## 6. PM-KUSUM (agricultural solar pumps) — NOT IMPLEMENTED

Per the build brief's explicit instruction, no PM-KUSUM content or calculator was built. ARK's vendor eligibility for PM-KUSUM has not been confirmed, and district-wise/state-wise scheme availability, application-window status, and beneficiary contribution formulas were not researched in this pass. This remains open for a future, separate research and implementation effort if ARK confirms it offers agricultural solar pump installation and holds (or obtains) the relevant approved-vendor status.

---

## Summary table

| Scheme | Rate/Cap | Status | Primary source directly reviewed? |
|---|---|---|---|
| Central CFA (PM Surya Ghar) | ₹30k/kW (2kW) + ₹18k (3rd kW), max ₹78k | Verified | Yes (MNRE PDF) |
| UP — UPNEDA | ₹15k/kW, max ₹30k | Partially verified | No |
| Bihar — State assistance | ₹10k/kW, max ₹20k, CAPEX only | Partially verified (date discrepancy noted) | No |
| West Bengal — SC/ST top-up | ₹5k/kW, max ₹15k (displayed) | **Unverified — conflicting interpretation** | No |
| ARK vendor registrations (all authorities) | — | Unverified, no public listing found | No |
| PM-KUSUM | — | Not implemented | N/A |
