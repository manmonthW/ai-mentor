import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const dataPath = new URL("../src/data/briefs.ts", import.meta.url);
const dynamicPagePath = new URL("../src/app/briefs/[date]/page.tsx", import.meta.url);
const legacyDetailPath = new URL("../src/app/briefs/2026-09-21/page.tsx", import.meta.url);
const listPagePath = new URL("../src/app/briefs/page.tsx", import.meta.url);
const homePagePath = new URL("../src/app/page.tsx", import.meta.url);
const source = (path = dataPath) => readFileSync(path, "utf8");

const editions = [
  {
    date: "2026-09-14",
    itemCount: 8,
  },
  {
    date: "2026-09-15",
    itemCount: 9,
  },
  {
    date: "2026-09-07",
    mainId: "tdwpwREQm2kdS4bP_-PATA",
    childIds: [
      "hom4EJYcoqa04t8P50LgGg", "NxRN1lU4trtXEd4_JPoZ4A", "-dXCb01gj3YCV6LHbH1AGw",
      "XVCgYnBi2LNLNSJ7Hh3fPw", "VG5eD0-yqmuQB-IxUW-8uQ", "X77LoTA2Wqq-nKbMo2OF_Q",
      "ykGMTXkVj-eWOy9TaXNvug", "tdwpwREQm2kdS4bP_-PATA",
    ],
    fullText: 5,
    titleOnly: 3,
    itemCount: 8,
  },
  {
    date: "2026-09-08",
    mainId: "RFaua7o2EhOIqck3q7AnJA",
    childIds: [
      "7UgT_nKsJBJdePgv_s8Piw", "l2FDgfFACHF_smQ0ZR2HTg", "bINXguaCisUfQ17tA61yUQ",
      "cXx-xxkXG666cvKjdktRoA", "PWd5S1Xew2540h7YsX85Mg", "JSO9e-sQK20Lx1hv01lKPg",
      "eeeJMjCSQftjskkFc60ZNA", "kR8VGXCqleCo_KzvdY-KNg", "f_5eMcbaZSs2vbK4JQ4nzA",
    ],
    fullText: 8,
    titleOnly: 1,
    itemCount: 9,
  },
  {
    date: "2026-09-09",
    mainId: "SJvFXVUYVbhI55aZWYj05w",
    childIds: [
      "Y13161SUQE3FH1mac8sIxA", "QjIQhrayJK47SAN2E5TpdA", "Z_kYT86kERNYwXrAC3w_Xw",
      "Ey0GaGl3erC6sm_ubOOEEQ", "XXK7ejnZinFSv8nnY_VxkA", "LtSA4ujn9Cs-WNu0sDOvfg",
      "SIFyLBt0JSkDUnjb45dIFQ", "9aHSWR4h02pEevAZyH1Lgg", "Ta66pElxaAC8Ulpwf5tCOw",
    ],
    fullText: 9,
    titleOnly: 0,
    itemCount: 9,
  },
  {
    date: "2026-09-10",
    mainId: "47WZuT9Lc2zaV8qXI9dfFw",
    childIds: [
      "LnUELzf0IyALtS4sCoEolw", "KlcYAmY8323gfv1XGgdUHA", "EetIRfqAB1bGkBmufZKYPw",
      "D-I1TCpkSsPuKLFVd-6fDA", "d2siJoxVpDPrcX5PXHZv3A", "IAyYxKWSMeC8seNkWdHq5Q",
      "VwHPYRm_UnUAPi0zTxkaCg", "m_olIo_4Xi8ZJmeCVeJvnA", "ojnPlORVWnNieziWaHVf8w",
    ],
    fullText: 9,
    titleOnly: 0,
    itemCount: 9,
  },
  {
    date: "2026-09-11",
    mainId: "5PP7Tazner724OxXpY8H_A",
    childIds: [
      "qg0NU3NNUbp1co2PdkAPAg", "DeRINAhowAGMobWR1yz_Ug", "TfqaD0HS3NAsOduYjC1Ptg",
      "SuVfrbU1265HXewb-YO8AA", "JKmcG1AUCINGOmD2U00VxA", "_cxfK9AlPhv635qkAu7hlA",
      "wFiCpTKjystW2rGfHxuong", "k4MVNOBVoy4uu4c4ZsMpDg", "k9-5_hoTp7uwuyadJcpECQ",
    ],
    fullText: 8,
    titleOnly: 1,
    itemCount: 9,
  },
  {
    date: "2026-09-16",
    mainId: "xcL6S0C8JN55D43b1b2lhA",
    childIds: Array(10).fill("xcL6S0C8JN55D43b1b2lhA"),
    fullText: 0,
    titleOnly: 10,
    itemCount: 10,
  },
  {
    date: "2026-09-17",
    mainId: "DstCN36veEO21no4_vo8Ng",
    childIds: Array(9).fill("DstCN36veEO21no4_vo8Ng"),
    fullText: 0,
    titleOnly: 9,
    itemCount: 9,
  },
  {
    date: "2026-09-18",
    mainId: "ePg0n47SQoLiA8AhtRWT0Q",
    childIds: Array(8).fill("ePg0n47SQoLiA8AhtRWT0Q"),
    fullText: 0,
    titleOnly: 8,
    itemCount: 8,
  },
  {
    date: "2026-09-20",
    mainId: "pL8UK11hs5z2qu5nwgl7bA",
    childIds: [
      "u3oTtbEFuTUAPWsEYZSXkw", "ZJHhQrDeiwOGkkaqHw7kqA", "JA-fKZLgoXpQl9G9xzmdog",
      "aZTOlQUnULqptBgGGKZXEg", "vAhhXRfpcVnGNeHgRIM69Q", "hLkEzbEvF8m79qmofngIZg",
      "ZEmB7xiRrvh7_eHvOogjhQ", "yTRfQCybSFsvb5wX0nY51g", "3LNY2w6t-xAaGa9roD4WYw",
    ],
    fullText: 4,
    titleOnly: 5,
    itemCount: 9,
  },
  {
    date: "2026-09-21",
    mainId: "T4DrR5-t0XpPeehtZbNPKg",
    childIds: [
      "rphPh91aHpcOovORbAo2Kw", "fQa_seXe03mm2f5ISqOHJQ", "WLnBfojjQHcuiqI6wteQUw",
      "KC71_44AnVQ9mnwBYJHGVA", "dQucrl2On0yDS1wxzAcAQg", "OFG-FkhmVDJ30VplYgLQZQ",
      "45mhPwu97oBIB0Ra3mcB3A", "tUOxFKGDGTweX193w_JCqA", "vwQB-j7eT25Wiz6ZJsiS3Q",
    ],
    fullText: 9,
    titleOnly: 0,
    itemCount: 9,
  },
  {
    date: "2026-09-22",
    mainId: "FFtUavCjawo40TokJjfw1w",
    childIds: [
      "YJmteuFKuOsHRemL9YjQbg", "QCHjEye57BUKUNInPKb4cA", "0x-tXOxlutrxE9YNODng0A",
      "-J598xWiMu6gIls_dERfRw", "9xswBSikTTErGX-LGjg4oA", "8IrHbNboy58FZO2PcxxSTw",
      "gbjDsY7AJv9hXxstGvPY3A", "rUrUNHWEQvEoQlAXK9MfDQ", "HZZEMDldR19mwlvmfpuCEA",
      "TXylfIKU0VZNO9eNzbW0mQ",
    ],
    fullText: 10,
    titleOnly: 0,
    itemCount: 10,
  },
  {
    date: "2026-09-23",
    mainId: "WHdSwsopsLsB15W6AP1zmQ",
    childIds: [
      "grok-4-7-20260923", "mimo-v2-6-20260923", "hy-image-3-5-20260923",
      "me-dex-1-0-20260923", "zhenwu-v900-20260923", "hygon-1000-20260923",
      "openai-math-agmai-20260923", "jev-interview-20260923", "rsi-verification-20260923",
    ],
    fullText: 6,
    titleOnly: 3,
    itemCount: 9,
  },
  {
    date: "2026-09-24",
    mainId: "4IBqsW_SbPT5zPA-HeNetw",
    childIds: [
      "KFjb2fHjorVE8O1ZjoM0-g", "5Iw9_q6DLws2vtwr2Qv46g", "7LODRsNVOdlFRceBIt-4MQ",
      "YeMNZiVkVLux6VEAeySgdQ", "MW6wBdCJEdgGYX1DE9FzXQ", "FRt7cN8hwQAKKgDV6n7dBg",
      "jfOcLNmEN50sOTEAjvuwVA", "aLOF_RZ91Wflm7xCHuIBgA", "AFVAMRv1SdPsM6-wWp2WsQ",
      "5qJ4B9iUG3p01NG0f-f-fg",
    ],
    fullText: 10,
    titleOnly: 0,
    itemCount: 10,
  },
  {
    date: "2026-09-28",
    mainId: "TpY2ipVnIkoPEIsZX_dLpQ",
    childIds: Array(10).fill("TpY2ipVnIkoPEIsZX_dLpQ"),
    fullText: 0,
    titleOnly: 10,
    itemCount: 10,
  },
  {
    date: "2026-10-26",
    mainId: "uzJ_duxdxeHCsaZ5rL4_0A",
    childIds: [
      "QxQzoGwxZtDt0Fp_9t2ECQ", "Q6Z-skAUH_na9g37VWbHew", "uqZpu1NYy7Iwn2Aj9OKL1g",
      "yUa8oh-IWfl5lDQzGSKWeg", "wZI16ieTOhSTln9D1bBNHA", "SKk0qKSzHP56nrDAz25FEg",
      "gg7HGvQ0w4uxOIjdrB7hFQ", "AaKoY-c7_CYzJB9U1sRg_w",
    ],
    fullText: 8,
    titleOnly: 0,
    itemCount: 8,
  },
  {
    date: "2026-10-20",
    mainId: "petCn1z6BUpKjmh5_RnaRg",
    childIds: [
      "o5XAgjI8YoynfTYv5mTr2A", "fO9snz_lnPxVg0q55chDFg", "EDOPeycZ5e6SWcl06ETCPA",
      "_0KYzDhvp4TEM4OS7tCrlw", "P_PWL2S-jVh0CUMYo-700Q", "3cnRdFHbWqGE_sLE4DtMyw",
      "LWmds0ZCSxLoMA60UFIxvA", "umUtmyGJdaH2B75RE9wBJg", "5jDYCDHITPnBODYpewW_Tg",
    ],
    fullText: 9,
    titleOnly: 0,
    itemCount: 9,
  },
  {
    date: "2026-10-28",
    mainId: "VFW1KJOhkNAYu8U13V8Qiw",
    childIds: ["w3jWPCkJyM4OtjY5mF22LA", "TObEkqvMWM17AsvbbxNVVw", "NGSctR7dCtNtBjH5qDnCzw", "nK97wujxRhNkJiJv5D-Trg", "dLo7juWSF5NKW1GAIzU0jw", "TJZVnqqudQQKJVvp9QaRVg", "b7dK5cIE2t_kcOf7QioTlA", "33a4ulmcGg3gtTGwZtUoTA", "lYmJUYEdLGNsABIx7V4EJA"],
    fullText: 9,
    titleOnly: 0,
    itemCount: 9,
  },
  {
    date: "2026-10-30",
    mainId: "knrSV0XoB9I4T4R7sJ7agA",
    childIds: [
      "GJjiIsD7dqsuaIjrxAlAew", "uvG1HdCEVeNmz96E_NazOQ", "TRdHethMYG_AQLDSkxqflg",
      "YoYS43E9f9_zl0YlXzqd2w", "8r9IEOa5RpNsWC6QCLqt0A", "T0ooATg8EQMqiG2TKWIpEw",
      "ZmeFrr7PsqW6zBPy4S0bjw", "knrSV0XoB9I4T4R7sJ7agA",
    ],
    fullText: 7,
    titleOnly: 1,
    itemCount: 8,
  },
  {
    date: "2026-11-12",
    mainId: "09_PR3kGSdpUrJuvOY8p0g",
    childIds: [
      "M-11bAau51c-PfyF7E-YHg", "cC14gJ-0JgGfawL4s5anoA", "sch617r-tqG_UOlzOmwg9Q",
      "Vov3uVjHMvJi7bZP2uArog", "RXuGNTEEoY5QWiJ2xjNafQ", "f6q1N-i-Xh1mtAFZnQP3qA",
      "w1xzkKGQdtd7KNJjS7SAyQ", "afcdRWyUCSH6SA-TA9cLmg",
    ],
    fullText: 8,
    titleOnly: 0,
    itemCount: 8,
  },
];

function editionBlock(text, date) {
  const start = text.indexOf(`date: "${date}"`);
  assert.notEqual(start, -1, `${date} edition missing`);
  const next = text.indexOf("\n  {\n    date:", start + 1);
  return text.slice(start, next === -1 ? text.indexOf("\n];", start) : next);
}

test("September 14-15 editions satisfy the complete data contract", () => {
  const text = source();
  const expectedCounts = new Map([
    ["2026-09-14", 8],
    ["2026-09-15", 9],
  ]);

  for (const [date, itemCount] of expectedCounts) {
    const block = editionBlock(text, date);
    const mainUrlMatch = block.match(/^\s{4}sourceUrl:\s*["']([^"']+)["']/m);
    assert.ok(mainUrlMatch, `${date}: main sourceUrl`);
    const mainUrl = new URL(mainUrlMatch[1]);
    assert.equal(mainUrl.protocol, "https:", `${date}: main source protocol`);
    assert.equal(mainUrl.hostname, "mp.weixin.qq.com", `${date}: main source host`);

    const childUrls = [...block.matchAll(/^\s{8}sourceUrl:\s*["']([^"']+)["']/gm)].map((match) => match[1]);
    assert.equal(childUrls.length, itemCount, `${date}: child source count`);
    const expectedUniqueSources = date === "2026-09-14" ? itemCount - 1 : itemCount;
    assert.equal(new Set(childUrls).size, expectedUniqueSources, `${date}: child source count must match the sources actually published`);
    childUrls.forEach((url) => {
      const parsed = new URL(url);
      assert.equal(parsed.protocol, "https:", `${date}: child source protocol`);
      assert.equal(parsed.hostname, "mp.weixin.qq.com", `${date}: child source host`);
    });

    for (const field of ["id", "category", "title", "tencentSummary", "interpretation", "whyItMatters", "evidenceLevel", "checkedAt", "sourceTitle", "sourceUrl"]) {
      assert.equal((block.match(new RegExp(`^\\s{8}${field}:`, "gm")) ?? []).length, itemCount, `${date}: ${field}`);
    }
    assert.equal((block.match(/^\s{8}evidenceLevel: "(?:full_text|title_only)"/gm) ?? []).length, itemCount, `${date}: evidence enum`);
    assert.equal((block.match(new RegExp(`^\\s{8}checkedAt: "${date}"`, "gm")) ?? []).length, itemCount, `${date}: checkedAt`);
    assert.match(block, /title: "珂的非官方整理：/, `${date}: nonofficial title`);
    assert.match(block, /本站为非官方整理/, `${date}: nonofficial copyright label`);
    assert.match(block, /版权归原作者(?:和发布者)?/, `${date}: copyright ownership`);
  }
});

test("brief detail template keeps safe external links and decorative icons hidden", () => {
  const detail = source(dynamicPagePath);
  const externalLinks = [...detail.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((match) => match[0]);
  assert.equal(externalLinks.length, 2);
  externalLinks.forEach((link) => assert.match(link, /rel="noopener noreferrer"/));
  assert.match(detail, /<StatusIcon[^>]*aria-hidden="true"/);
  assert.equal((detail.match(/<ArrowUpRight[^>]*aria-hidden="true"/g) ?? []).length, 2);
  assert.match(detail, /<ArrowLeft[^>]*aria-hidden="true"/);
});

test("all brief editions have valid, unique WeChat sources and required fields", () => {
  const text = source();
  for (const edition of editions.filter(({ mainId }) => mainId)) {
    const block = editionBlock(text, edition.date);
    assert.match(block, new RegExp(`sourceUrl: "https://mp\\.weixin\\.qq\\.com/s/${edition.mainId}"`));
    const urls = [...block.matchAll(/^\s{8}sourceUrl:\s*["']([^"']+)["']/gm)].map((match) => match[1]);
    assert.equal(urls.length, edition.itemCount);
    const mainUrl = `https://mp.weixin.qq.com/s/${edition.mainId}`;
    const fallbackUrls = urls.filter((url) => url === mainUrl);
    const childUrls = urls.filter((url) => url !== mainUrl);
    assert.equal(new Set(childUrls).size, childUrls.length);
    if (fallbackUrls.length && fallbackUrls.length === edition.itemCount) {
      assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, edition.itemCount);
    }
    assert.deepEqual(urls.map((url) => url.split("/").at(-1)), edition.childIds);
    urls.forEach((url) => {
      const parsed = new URL(url);
      assert.equal(parsed.protocol, "https:");
      assert.equal(parsed.hostname, "mp.weixin.qq.com");
    });
    for (const field of ["tencentSummary", "interpretation", "whyItMatters", "evidenceLevel", "checkedAt", "sourceTitle", "sourceUrl"]) {
      assert.equal((block.match(new RegExp(`^\\s{8}${field}:`, "gm")) ?? []).length, edition.itemCount, `${edition.date}: ${field}`);
    }
    assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, edition.fullText);
    assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, edition.titleOnly);
  }
});

test("requested September 16-28 brief batch exists with exact source item counts", () => {
  const text = source();
  const expected = new Map([
    ["2026-09-16", 10],
    ["2026-09-17", 9],
    ["2026-09-18", 8],
    ["2026-09-20", 9],
    ["2026-09-21", 9],
    ["2026-09-22", 10],
    ["2026-09-23", 9],
    ["2026-09-24", 10],
    ["2026-09-28", 10],
  ]);
  for (const [date, itemCount] of expected) {
    const block = editionBlock(text, date);
    assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, itemCount, date);
  }
});

test("homepage and sitemap discover briefs from the data layer", () => {
  const home = source(homePagePath);
  const sitemap = source(new URL("../src/app/sitemap.ts", import.meta.url));
  assert.match(home, /reduce\([\s\S]*brief\.date > latest\.date/);
  assert.doesNotMatch(home, /href="\/briefs\/2026-09-21"/);
  assert.match(sitemap, /briefs\.map/);
  assert.doesNotMatch(sitemap, /"\/briefs\/2026-09-21"/);
});

test("new five-edition batch preserves current evidence scope, attribution, and copyright", () => {
  const text = source();
  for (const date of ["2026-09-07", "2026-09-08", "2026-09-09", "2026-09-10", "2026-09-11"]) {
    const block = editionBlock(text, date);
    const expected = editions.find((edition) => edition.date === date);
    assert.equal((block.match(/^\s{8}checkedAt: "2026-09-22"/gm) ?? []).length, expected.itemCount);
    assert.match(block, /珂的非官方整理/);
    assert.match(block, /已读取正文不等于独立交叉核验/);
    assert.match(block, /版权归原作者/);
    assert.doesNotMatch(block, /已证实|事实证明|必将|一定会/);
  }
});

test("2026-09-20 preserves requested evidence state, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-09-20");
  assert.equal((block.match(/^\s{8}checkedAt: "2026-09-21"/gm) ?? []).length, 9);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /已读取正文不等于独立交叉核验/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /据(?:原文|官方)|原文称|官方称|腾讯摘要/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会/);
});

test("2026-09-23 preserves requested evidence state, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-09-23");
  assert.equal((block.match(/^\s{8}checkedAt: "2026-09-23"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 3);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /已读取正文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要|厂商称|OpenAI 称|认为/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会/);
});

test("2026-09-24 preserves complete source order, current evidence state, and attribution", () => {
  const block = editionBlock(source(), "2026-09-24");
  assert.equal((block.match(/^\s{8}checkedAt: "2026-09-24"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /已读取正文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要|关联原文|官方称|厂商|认为/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会/);
});

test("2026-09-28 preserves summary-only evidence, explicit attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-09-28");
  assert.equal((block.match(/^\s{8}checkedAt: "2026-09-28"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.match(block, /仅主文摘要层级/);
  assert.match(block, /读取主文摘要不等于读取关联原文，也不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /链接回腾讯研究院主文/);
  assert.equal((block.match(/腾讯摘要称/g) ?? []).length >= 20, true);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-20 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-20");
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-20"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|认为/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-21 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-21");
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-21"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 9);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /主文微信直链未能取得/);
  assert.match(block, /腾讯摘要称|关联原文|认为/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("detail route is one reusable dynamic template", () => {
  assert.equal(existsSync(dynamicPagePath), true);
  assert.equal(existsSync(legacyDetailPath), false);
  const detail = source(dynamicPagePath);
  assert.match(detail, /generateStaticParams/);
  assert.match(detail, /getBrief\(date\)/);
  assert.match(detail, /notFound\(\)/);
  assert.doesNotMatch(detail, /getBrief\("2026-09-21"\)/);
  assert.match(detail, /brief\.items\.length/);
  assert.match(detail, /NON-OFFICIAL AI BRIEF/);
});

test("attribution surfaces and link accessibility remain explicit", () => {
  const data = source();
  const detail = source(dynamicPagePath);
  assert.match(detail, /珂的非官方整理/);
  assert.match(source(listPagePath), /珂的非官方整理|brief\.title/);
  assert.match(source(homePagePath), /珂的非官方整理|briefs/);
  assert.match(data, /基于腾讯研究院公开主文和关联原文的短摘要与评论/);
  assert.equal((detail.match(/target="_blank" rel="noopener noreferrer"/g) ?? []).length, 2);
  assert.match(detail, /<StatusIcon[^>]*aria-hidden="true"/);
});

test("2026-10-22 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-22");
  assert.equal((block.match(/^\s{8}id: "20261022-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-22"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 8);
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/ucLT1c0QVPPBfmsmEhQMfQ"/g) ?? []).length,
    1,
  );
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|原文/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-23 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-23");
  assert.equal((block.match(/^\s{8}id: "20261023-/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-23"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 10);
  assert.match(
    block,
    /^ {4}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999169&idx=1&sn=74215be841af0a3e1e82c66f5a9f7103"/m,
  );
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /聚合站 aiexpress\.news 当时尚未同步本期/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|原文/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-13 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-13");
  assert.equal((block.match(/^\s{8}id: "20261013-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-13"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 9);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261013-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(childUrls).size, 9);
  assert.match(
    block,
    /^ {4}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999049&idx=1&sn=34cbd6a833d5b660ce9071c071ff49ac"/m,
  );
  assert.match(block, /腾讯研究院AI速递 20261013/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|原文/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-27 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-27");
  assert.equal((block.match(/^\s{8}id: "20261027-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-27"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261027-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(childUrls).size, 8);
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/VwPzvrdABZ20KZTbrsSdBw"/g) ?? []).length,
    1,
  );
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|认为/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-26 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-26");
  assert.equal((block.match(/^\s{8}id: "20261026-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-26"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261026-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(childUrls).size, 8);
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/uzJ_duxdxeHCsaZ5rL4_0A"/g) ?? []).length,
    1,
  );
  assert.match(block, /腾讯研究院 AI 速递 20261026/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|原文/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-28 reads every linked article as full_text with proper attribution and copyright", () => {
  const block = editionBlock(source(), "2026-10-28");
  assert.equal((block.match(/^\s{8}id: "20261028-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-28"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 9);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261028-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(childUrls).size, 9);
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/VFW1KJOhkNAYu8U13V8Qiw"/g) ?? []).length,
    1,
  );
  assert.match(block, /腾讯研究院 AI 速递 20261028/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|原文/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-30 edition keeps main-article fallback, evidence scope, and attribution", () => {
  const block = editionBlock(source(), "2026-10-30");
  assert.equal((block.match(/^\s{8}id: "20261030-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-30"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 7);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261030-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(childUrls).size, 8);
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/knrSV0XoB9I4T4R7sJ7agA"/g) ?? []).length,
    2,
  );
  assert.match(block, /腾讯研究院 AI 速递 20261030/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-10-29 edition keeps full-text evidence, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-10-29");
  assert.equal((block.match(/^\s{8}id: "20261029-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-10-29"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261029-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(childUrls).size, 8);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/XVEEj2xWdcJiXCM27k_BFw"/g) ?? []).length,
    1,
  );
  assert.match(block, /腾讯研究院 AI 速递 20261029/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|原文/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-04 edition keeps evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-04");
  assert.equal((block.match(/^\s{8}id: "20261104-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-04"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261104-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9); // all 9 item URLs are unique
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/rzJfuZIezq2s1ENQ7A5G8Q"/g) ?? []).length,
    1, // only at edition level, item 9 now has its own independent URL
  );
  assert.match(block, /腾讯研究院 AI 速递 20261104/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-03 edition keeps full-text evidence, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-03");
  assert.equal((block.match(/^\s{8}id: "20261103-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-03"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\//gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 9);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261103-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.equal(
    (block.match(/sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/YYW39I1dsYZBFnq4HLU90g"/g) ?? []).length,
    1,
  );
  assert.match(block, /腾讯研究院 AI 速递 20261103/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称|关联原文|原文/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-02 edition keeps full-text evidence, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-02");
  assert.equal((block.match(/^\s{8}id: "20261102-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-02"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261102-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 8);
  assert.equal(new Set(childUrls).size, 8);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.equal(
    (block.match(/^\s{4}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/g4WgiZXAnIg-ig8VxGACYQ"/gm) ?? []).length,
    1,
  );
  assert.match(block, /腾讯研究院 AI 速递 20261102/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-05 edition keeps evidence levels, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-05");
  assert.equal((block.match(/^\s{8}id: "20261105-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-05"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 7);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261105-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 8);
  assert.equal(new Set(childUrls).size, 8);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.equal(
    (block.match(/^\s{4}sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\/VOS5pyWO72eqQkuWvWXh2w"/gm) ?? []).length,
    1,
  );
  assert.match(block, /腾讯研究院 AI 速递 20261105/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-06 edition keeps evidence levels, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-06");
  assert.equal((block.match(/^\s{8}id: "20261106-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-06"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261106-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /mid=2650999421/);
  assert.match(block, /sn=96cbb791ee812e81f49f7bbe8370a949/);
  assert.match(block, /腾讯研究院 AI 速递 20261106/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /title_only/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-09 edition keeps evidence levels, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-09");
  assert.equal((block.match(/^\s{8}id: "20261109-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-09"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 7);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261109-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 3);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 3);
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^\"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 8);
  assert.equal(new Set(childUrls).size, 8);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /T8-qyn_NeVb_OV1IeS0zgw/);
  assert.match(block, /腾讯研究院 AI 速递 20261109/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /title_only/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-10 edition keeps evidence levels, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-10");
  assert.equal((block.match(/^\s{8}id: "20261110-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-10"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 7);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261110-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 1);
  const urls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(urls.length, 8);
  assert.equal(new Set(urls).size, 8);
  const wxUrls = urls.filter((url) => url.startsWith("https://mp.weixin.qq.com/s/"));
  assert.equal(wxUrls.length, 7);
  wxUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /105554\.html/);
  assert.match(block, /腾讯研究院 AI 速递 20261110/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /title_only/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-11 edition keeps evidence levels, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-11");
  assert.equal((block.match(/^\s{8}id: "20261111-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-11"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261111-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 1);
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /2EhgQo8H3XiL4G88Btu8Xg/);
  assert.match(block, /腾讯研究院 AI 速递 20261111/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-12 edition keeps evidence levels, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-12");
  assert.equal((block.match(/^\s{8}id: "20261112-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-12"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261112-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 7);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 0);
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/mp\.weixin\.qq\.com\/s\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 8);
  assert.equal(new Set(childUrls).size, 8);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /09_PR3kGSdpUrJuvOY8p0g/);
  assert.match(block, /腾讯研究院 AI 速递 20261112/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-13 edition keeps evidence levels, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-13");
  assert.equal((block.match(/^\s{8}id: "20261113-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-13"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "(?:生成式 AI|前沿科技|报告观点)"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}title: "/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261113-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 3);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 3);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "(https:\/\/[^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 8);
  assert.equal(new Set(childUrls).size, 8);
  const wechatUrls = childUrls.filter((url) => url.startsWith("https://mp.weixin.qq.com/s/"));
  assert.equal(wechatUrls.length, 7);
  wechatUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.ok(childUrls.includes("https://runway.com/news/company-news/praxis-1-is-now-available"));
  assert.match(block, /M1-ijrXQcpuR6MZn12yarA/);
  assert.match(block, /腾讯研究院 AI 速递 20261113/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /读取关联原文不等于独立交叉核验/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者和发布者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-16 edition preserves title-only evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-16");
  assert.equal((block.match(/^\s{8}id: "20261116-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-16"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 7);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 1);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261116-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999573/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /wappoc_appmsgcaptcha/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-17 edition preserves title-only evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-17");
  assert.equal((block.match(/^\s{8}id: "20261117-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-17"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 3);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261117-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999598/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /wappoc_appmsgcaptcha/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-18 edition preserves title-only evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-18");
  assert.equal((block.match(/^\s{8}id: "20261118-/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-18"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 5);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 3);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261118-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 10);
  assert.equal(new Set(childUrls).size, 10);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999644/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /wappoc_appmsgcaptcha/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-19 edition preserves title-only evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-19");
  assert.equal((block.match(/^\s{8}id: "20261119-/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-19"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261119-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 10);
  assert.equal(new Set(childUrls).size, 10);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
  });
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999699/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /微信验证/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-20 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-20");
  assert.equal((block.match(/^\s{8}id: "20261120-/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-20"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261120-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 10);
  assert.equal(new Set(childUrls).size, 10);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  assert.equal(
    childUrls.filter((url) => url.includes("__biz=MjM5OTE0ODA2MQ==&mid=2650999702")).length,
    0,
  );
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999702/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /微信验证/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});


test("2026-11-23 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-23");
  assert.equal((block.match(/^\s{8}id: "20261123-/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-23"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261123-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 10);
  assert.equal(new Set(childUrls).size, 10);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  assert.equal(
    childUrls.filter((url) => url.includes("__biz=MjM5OTE0ODA2MQ==&mid=2650999738")).length,
    0,
  );
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999738/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /微信验证/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-24 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-24");
  assert.equal((block.match(/^\s{8}id: "20261124-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-24"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 5);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 1);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261124-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 8);
  assert.equal(new Set(childUrls).size, 8);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  assert.equal(
    childUrls.filter((url) => url.includes("__biz=MjM5OTE0ODA2MQ==&mid=2650999749")).length,
    0,
  );
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999749/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /微信验证/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-25 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-25");
  assert.equal((block.match(/^\s{8}id: "20261125-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-25"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 1);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261125-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  // Ensure new edition does not reuse old edition's mid
  assert.equal(
    childUrls.filter((url) => url.includes("__biz=MjM5OTE0ODA2MQ==&mid=2650999749")).length,
    0,
  );
  // Main article URL should point to mid=2650999775
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999775/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  // Independent re-check: evidence note must record browser full-text reading
  assert.match(block, /浏览器打开并读取文章正文节点/);
  // Re-check removed numbers and file names that the linked sources do not contain
  assert.doesNotMatch(block, /approvals\.yml|seats:0|63\.89|91\.52|73\.48|0\.744|0\.832|0\.08%|0\.54%/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-26 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-26");
  assert.equal((block.match(/^\s{8}id: "20261126-/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-26"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 7);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 3);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 0);
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261126-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
  );
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 10);
  assert.equal(new Set(childUrls).size, 10);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  assert.equal(
    childUrls.filter((url) => url.includes("__biz=MjM5OTE0ODA2MQ==&mid=2650999775")).length,
    0,
  );
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999794/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-27 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-27");
  // 9 items total
  assert.equal((block.match(/^\s{8}id: "20261127-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-27"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  // Category counts: 2 generative AI, 5 frontier tech, 2 reports/opinions
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 2);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 5);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  // IDs sequential 01-09
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261127-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  // All child source URLs are mp.weixin.qq.com short links
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  // Main article URL should point to mid=2650999821
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999821/);
  assert.match(block, /珂的非官方整理/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  // Evidence note must record full-text reading scope
  assert.match(block, /full_text/);
  assert.match(block, /curl 移动端微信 UA/);
  // No absolute certainty language
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-11-30 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-11-30");
  // 8 items total
  assert.equal((block.match(/^\s{8}id: "20261130-/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-11-30"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 8);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 8);
  // Category counts: 4 generative AI, 0 frontier tech, 4 reports/opinions
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 4);
  // IDs sequential 01-08
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261130-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08"],
  );
  // All child source URLs are mp.weixin.qq.com short links and unique
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 8);
  assert.equal(new Set(childUrls).size, 8);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  // Main article URL should point to mid=2650999864
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999864/);
  // Brief-level title, description, evidence note and copyright notice present
  assert.match(block, /珂的非官方整理：腾讯研究院 AI 速递 20261130/);
  assert.match(block, /description: "从/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /full_text/);
  // Evidence note must record how the edition was located when the author mirror lagged
  assert.match(block, /aiexpress/);
  assert.match(block, /搜狐/);
  assert.match(block, /大数跨境/);
  assert.match(block, /浏览器子代理/);
  // No absolute certainty language
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-12-01 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-12-01");
  // 9 items total
  assert.equal((block.match(/^\s{8}id: "20261201-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-12-01"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  // Category counts: 6 generative AI, 1 frontier tech, 2 reports/opinions
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 6);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 1);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  // IDs sequential 01-09
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261201-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  // All child source URLs are mp.weixin.qq.com short links and unique
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  // Main article URL should point to mid=2650999873
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999873/);
  // Brief-level fields present
  assert.match(block, /珂的非官方整理：腾讯研究院 AI 速递 20261201/);
  assert.match(block, /description: "从/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /evidenceNote:/);
  assert.match(block, /aiexpress/);
  assert.match(block, /浏览器子代理/);
  assert.match(block, /album_id=3349853949226418182/);
  // No absolute certainty language
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-12-02 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-12-02");
  // 9 items total
  assert.equal((block.match(/^\s{8}id: "20261202-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-12-02"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  // Category counts: 4 generative AI, 3 frontier tech, 2 reports/opinions
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 3);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  // IDs sequential 01-09
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261202-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  // All child source URLs are mp.weixin.qq.com short links and unique
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  // Main article URL should point to mid=2650999900
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999900/);
  // Brief-level fields present
  assert.match(block, /珂的非官方整理：腾讯研究院 AI 速递 20261202/);
  assert.match(block, /description: "从/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /evidenceNote:/);
  assert.match(block, /aiexpress/);
  assert.match(block, /浏览器子代理/);
  assert.match(block, /无缺期/);
  // No absolute certainty language
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-12-03 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-12-03");
  // 9 items total
  assert.equal((block.match(/^\s{8}id: "20261203-/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-12-03"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 9);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 9);
  // Category counts: 5 generative AI, 3 frontier tech, 1 reports/opinions
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 5);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 3);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 1);
  // IDs sequential 01-09
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261203-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
  );
  // All child source URLs are mp.weixin.qq.com short links and unique
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 9);
  assert.equal(new Set(childUrls).size, 9);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  // Main article URL should point to mid=2650999920
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999920/);
  // Brief-level fields present
  assert.match(block, /珂的非官方整理：腾讯研究院 AI 速递 20261203/);
  assert.match(block, /description: "从/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /evidenceNote:/);
  assert.match(block, /aiexpress/);
  assert.match(block, /浏览器子代理/);
  assert.match(block, /activity-name/);
  // No absolute certainty language
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});

test("2026-12-04 edition records full-text evidence scope, attribution, and copyright", () => {
  const block = editionBlock(source(), "2026-12-04");
  // 10 items total
  assert.equal((block.match(/^\s{8}id: "20261204-/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}checkedAt: "2026-12-04"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
  assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, 10);
  assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, 10);
  // Category counts: 4 generative AI, 4 frontier tech, 2 reports/opinions
  assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, 4);
  assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, 2);
  // IDs sequential 01-10
  assert.deepEqual(
    [...block.matchAll(/^\s{8}id: "20261204-(\d{2})"/gm)].map((m) => m[1]),
    ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
  );
  // All child source URLs are mp.weixin.qq.com short links and unique
  const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(childUrls.length, 10);
  assert.equal(new Set(childUrls).size, 10);
  childUrls.forEach((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.hostname, "mp.weixin.qq.com");
    assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
  });
  // Main article URL should point to mid=2650999925
  assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=2650999925/);
  // Brief-level fields present
  assert.match(block, /珂的非官方整理：腾讯研究院 AI 速递 20261204/);
  assert.match(block, /description: "从/);
  assert.match(block, /本站为非官方整理/);
  assert.match(block, /版权归原作者/);
  assert.match(block, /腾讯摘要称/);
  assert.match(block, /evidenceNote:/);
  assert.match(block, /aiexpress/);
  assert.match(block, /浏览器子代理/);
  assert.match(block, /共 10 条/);
  // No absolute certainty language
  assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
});


// 2026-12-07 ~ 2026-12-16 八期补齐：逐期校验条目数、分类计数、ID 连续性、子链接唯一性、主文 mid 与措辞口径。
const december2026Editions = [
  { date: "2026-12-07", itemCount: 10, gen: 1, frontier: 3, report: 6, mid: "2650999942" },
  { date: "2026-12-08", itemCount: 9, gen: 1, frontier: 3, report: 5, mid: "2650999949" },
  { date: "2026-12-09", itemCount: 8, gen: 3, frontier: 3, report: 2, mid: "2650999966" },
  { date: "2026-12-10", itemCount: 10, gen: 5, frontier: 4, report: 1, mid: "2650999985" },
  { date: "2026-12-11", itemCount: 8, gen: 5, frontier: 2, report: 1, mid: "2651000002" },
  { date: "2026-12-14", itemCount: 9, gen: 2, frontier: 4, report: 3, mid: "2651000045" },
  { date: "2026-12-15", itemCount: 8, gen: 7, frontier: 0, report: 1, mid: "2651000053" },
  { date: "2026-12-16", itemCount: 9, gen: 6, frontier: 1, report: 2, mid: "2651000063" },
  { date: "2026-12-17", itemCount: 9, gen: 5, frontier: 2, report: 2, mid: "2651000074" },
  { date: "2026-12-18", itemCount: 10, gen: 8, frontier: 1, report: 1, mid: "2651000088" },
];

for (const edition of december2026Editions) {
  const { date, itemCount, gen, frontier, report, mid } = edition;
  const compact = date.replaceAll("-", "");
  const expectedIds = Array.from({ length: itemCount }, (_, i) => String(i + 1).padStart(2, "0"));

  test(`${date} edition records full-text evidence scope, attribution, and copyright`, () => {
    const block = editionBlock(source(), date);
    assert.equal((block.match(new RegExp(`^\\s{8}id: "${compact}-`, "gm")) ?? []).length, itemCount);
    assert.equal((block.match(new RegExp(`^\\s{8}checkedAt: "${date}"`, "gm")) ?? []).length, itemCount);
    assert.equal((block.match(/^\s{8}evidenceLevel: "full_text"/gm) ?? []).length, itemCount);
    assert.equal((block.match(/^\s{8}evidenceLevel: "title_only"/gm) ?? []).length, 0);
    assert.equal((block.match(/^\s{8}tencentSummary:/gm) ?? []).length, itemCount);
    assert.equal((block.match(/^\s{8}interpretation:/gm) ?? []).length, itemCount);
    assert.equal((block.match(/^\s{8}whyItMatters:/gm) ?? []).length, itemCount);
    assert.equal((block.match(/^\s{8}sourceTitle: "/gm) ?? []).length, itemCount);

    assert.equal((block.match(/^\s{8}category: "生成式 AI"/gm) ?? []).length, gen);
    assert.equal((block.match(/^\s{8}category: "前沿科技"/gm) ?? []).length, frontier);
    assert.equal((block.match(/^\s{8}category: "报告观点"/gm) ?? []).length, report);

    assert.deepEqual(
      [...block.matchAll(new RegExp(`^\\s{8}id: "${compact}-(\\d{2})"`, "gm"))].map((m) => m[1]),
      expectedIds
    );

    const childUrls = [...block.matchAll(/^\s{8}sourceUrl: "([^"]+)"/gm)].map((m) => m[1]);
    assert.equal(childUrls.length, itemCount);
    assert.equal(new Set(childUrls).size, itemCount);
    childUrls.forEach((url) => {
      assert.match(url, /^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/);
    });

    assert.match(block, /sourceUrl: "https:\/\/mp\.weixin\.qq\.com\/s\?__biz=MjM5OTE0ODA2MQ==&mid=/);
    assert.match(block, new RegExp(`mid=${mid}`));
    assert.ok(block.includes(`珂的非官方整理：腾讯研究院 AI 速递 ${compact}`));
    assert.match(block, /description: "从/);
    assert.match(block, /本站为非官方整理/);
    assert.match(block, /版权归原作者/);
    assert.match(block, /腾讯摘要称/);
    assert.match(block, /evidenceNote:/);
    assert.match(block, /aiexpress/);
    assert.match(block, /浏览器子代理/);
    assert.match(block, new RegExp(`共 ${itemCount} 条`));

    assert.doesNotMatch(block, /已证实|事实证明|必将|一定会|可以确认/);
  });
}
