// Bundle único. Sem segredos. Ambiente demo bloqueado, execução desligada por omissão.

// Lista final fechada pelo Fabiano em 18/12/2026: 592 símbolos OK na validação Bybit.
// md5 da lista de origem: 08c0d8580b78a5f28ceb16d08c89e54c
const SYMBOLS = [
  "NOTUSDT","INITUSDT","AKEUSDT","AEONUSDT","EGLDUSDT","BOTUSDT",
  "MRNAUSDT","NMRUSDT","FILUSDT","WLDUSDT","ARXUSDT","SOXLUSDT",
  "USDEXUSDT","NVDLUSDT","MVLLUSDT","EIGENUSDT","MSTUUSDT","ENAUSDT",
  "AMDLUSDT","RIVERUSDT","FLUIDUSDT","B2USDT","DUSKUSDT","MOVRUSDT",
  "INTWUSDT","LDOUSDT","FETUSDT","ORDIUSDT","NESAUSDT","TIAUSDT",
  "PENDLEUSDT","WIFUSDT","MMTUSDT","BMNRUSDT","RVNUSDT","CLSKUSDT",
  "1000000MOGUSDT","BIOUSDT","ALABUSDT","CRDOUSDT","USARUSDT","FFUSDT",
  "UBUSDT","CONLUSDT","XPLUSDT","STRKUSDT","TEMUSDT","CRVUSDT",
  "MONUSDT","LABUSDT","CASHCATUSDT","JUPUSDT","APTUSDT","COOKIEUSDT",
  "TWTUSDT","CHIPUSDT","ROBOUSDT","ARMUSDT","ZILUSDT","ACHUSDT",
  "VIRTUALUSDT","BEUSDT","AVNTUSDT","ARUSDT","GENIUSUSDT","CFGUSDT",
  "TQQQUSDT","WUSDT","OPENUSDT","DOTUSDT","ETHUSDT","SHAZUSDT",
  "ATHUSDT","FARTCOINUSDT","1000NEIROCTOUSDT","YFIUSDT","DRVUSDT","ELSAUSDT",
  "CROUSDT","0GUSDT","PLUMEUSDT","MINAUSDT","LINKUSDT","ICPUSDT",
  "ASTSUSDT","KAITOUSDT","SUIUSDT","IRENUSDT","AIXBTUSDT","FWDIUSDT",
  "GALAUSDT","METUSDT","XDCUSDT","CVXUSDT","AZTECUSDT","FOGOUSDT",
  "MARSCOINUSDT","GRASSUSDT","INFQUSDT","WALUSDT","MORPHOUSDT","ZEREBROUSDT",
  "PEOPLEUSDT","AAVEUSDT","KSMUSDT","PYTHUSDT","RAYDIUMUSDT","1000BONKUSDT",
  "ARCUSDT","NBISUSDT","LITUSDT","NVDAUSDT","1INCHUSDT","SNXXUSDT",
  "THETAUSDT","CBRSUSDT","NIULAIUSDT","HOODUSDT","SKUUUSDT","GIGGLEUSDT",
  "MARAUSDT","OGNUSDT","PROVEUSDT","POWERUSDT","CRWVUSDT","ADAUSDT",
  "POETUSDT","AAOIUSDT","BABYUSDT","FLOCKUSDT","ONDOUSDT","RENDERUSDT",
  "DASHUSDT","ZKUSDT","DOGEUSDT","POPCATUSDT","ARKMUSDT","SAPIENUSDT",
  "COHRUSDT","BROCCOLIUSDT","DEXEUSDT","SEIUSDT","XTZUSDT","2ZUSDT",
  "MRVLUSDT","UNIUSDT","ZAMAUSDT","TAOUSDT","MSTRUSDT","LITEUSDT",
  "RAMUSDT","AMDSTOCKUSDT","CGPTUSDT","GOATUSDT","KORUUSDT","ETCUSDT",
  "JELLYJELLYUSDT","ROSEUSDT","SNXUSDT","CRCLUSDT","SANDUSDT","APEUSDT",
  "USUSDT","STXXUSDT","ZENUSDT","BILLUSDT","AXSUSDT","HBARUSDT",
  "NIGHTUSDT","FOLKSUSDT","BEATUSDT","VANAUSDT","REUSDT","SOLUSDT",
  "PHAUSDT","JASMYUSDT","AXTIUSDT","ALTUSDT","DEEPUSDT","MEWUSDT",
  "ENSOUSDT","AEHRUSDT","SYRUPUSDT","COTIUSDT","GASUSDT","SLPUSDT",
  "DELLUSDT","RLCUSDT","ETHFIUSDT","NEOUSDT","BATUSDT","INTCUSDT",
  "AUSDT","ONTUSDT","AKTUSDT","BOMEUSDT","USELESSUSDT","SMCIUSDT",
  "IRYSUSDT","CYPHUSDT","INJUSDT","BERAUSDT","PIPPINUSDT","WDCUSDT",
  "ONGUSDT","OPGUSDT","HUSDT","POWRUSDT","HOMEUSDT","PENGUUSDT",
  "API3USDT","MELANIAUSDT","GMTUSDT","MEUSDT","PUMPFUNUSDT","SPACEUSDT",
  "ZETAUSDT","JTOUSDT","RSRUSDT","SUSDT","AVAXUSDT","MANAUSDT",
  "SAHARAUSDT","TNSRUSDT","GMXUSDT","HMSTRUSDT","STXUSDT","XLMUSDT",
  "BANANAUSDT","BRETTUSDT","FORMUSDT","KITEUSDT","DDOGUSDT","ENSUSDT",
  "RAVEUSDT","KAVAUSDT","ORCLUSDT","ALCHUSDT","IOTAUSDT","CHILLGUYUSDT",
  "MUUUSDT","NOMUSDT","COAIUSDT","HUMAUSDT","ZHIPUUSDT","EWTUSDT",
  "VETUSDT","LRCXUSDT","GRTUSDT","CVCUSDT","SHIB1000USDT","WLFIUSDT",
  "MOODENGUSDT","SMHUSDT","BBUSDT","1000PEPEUSDT","SOXXUSDT","XRPUSDT",
  "HPEUSDT","SUSHIUSDT","ZROUSDT","FLOWUSDT","SSVUSDT","COINUSDT",
  "OGUSDT","ONDSUSDT","ARBUSDT","AEROUSDT","OPNUSDT","TUSDT",
  "BCHUSDT","DYDXUSDT","IONQUSDT","ONUSDT","ESPORTSUSDT","BICOUSDT",
  "AGLDUSDT","AUCTIONUSDT","MANTAUSDT","MNTUSDT","KERNELUSDT","PURRUSDT",
  "QNTUSDT","VVVUSDT","AMATUSDT","RDWUSDT","ALGOUSDT","CHZUSDT",
  "POLUSDT","STABLEUSDT","TWSTUSDT","SAGAUSDT","ZKPUSDT","CIENUSDT",
  "RUNEUSDT","IBITUSDT","TSMUSDT","MINIMAXUSDT","BTCUSDT","COWUSDT",
  "USUALUSDT","SOPHUSDT","TRIAUSDT","GRAMUSDT","GRIFFAINUSDT","AIGENSYNUSDT",
  "PLTRUSDT","ORCAUSDT","GEVUSDT","TRBUSDT","ASMLUSDT","LUMIAUSDT",
  "MEMEUSDT","OPUSDT","1000LUNCUSDT","HYPEUSDT","QTUMUSDT","ADIUSDT",
  "DOODUSDT","INXUSDT","SKYUSDT","HIVEUSDT","QCOMUSDT","BLURUSDT",
  "ENJUSDT","YGGUSDT","BNCUSDT","MOVEUSDT","SXTUSDT","CELOUSDT",
  "LUNA2USDT","TRUMPUSDT","ZHONGJIUSDT","WAVESUSDT","GLWUSDT","INUSDT",
  "PRLUSDT","LONGXIAUSDT","SENTUSDT","CLANKERUSDT","FLEXUSDT","CCUSDT",
  "SAMSUNGEMUSDT","REDUSDT","ZORAUSDT","SNDKUSDT","CPUSDT","TXNUSDT",
  "BTRUSDT","BTWUSDT","AVGOUSDT","KATUSDT","CATIUSDT","SKHYUSDT",
  "HYPERUSDT","CYBERUSDT","IMXUSDT","LAUSDT","DRAMUSDT","DYMUSDT",
  "NEARUSDT","NILUSDT","METAUSDT","AXISUSDT","CAKEUSDT","MAGSUSDT",
  "BSVUSDT","KGENUSDT","RDDTUSDT","GOOGLUSDT","APEXUSDT","CARVUSDT",
  "IOTXUSDT","UMAUSDT","QNTXUSDT","CSCOUSDT","BIGTIMEUSDT","BIRBUSDT",
  "SIGNUSDT","IOUSDT","HIMSUSDT","DOSUSDT","SQDUSDT","KASUSDT",
  "SKHYNIXUSDT","THEUSDT","MSFTUSDT","BANKUSDT","TREEUSDT","MYXUSDT",
  "RKLBUSDT","OKBUSDT","SAMSUNGUSDT","WETUSDT","BUSDT","COMPUSDT",
  "SLXUSDT","1000RATSUSDT","QQQUSDT","BNBUSDT","EULUSDT","AMZNUSDT",
  "LSKUSDT","ALLOUSDT","TEAMUSDT","LPTUSDT","ZKCUSDT","TRUSTUSDT",
  "BLENDUSDT","COREUSDT","CRWDUSDT","MUUSDT","SAFEUSDT","MIRAUSDT",
  "SUPERUSDT","CLUSDT","FUTUUSDT","ZRXUSDT","LTCUSDT","B3USDT",
  "RECALLUSDT","WCTUSDT","SPKUSDT","TSLAUSDT","NETUSDT","FUSDT",
  "BZUSDT","SPXUSDT","EWJUSDT","DGAIUSDT","XMRUSDT","APRUSDT",
  "HANAUSDT","EWYUSDT","POPMARTUSDT","AXLUSDT","IOSTUSDT","BXUSDT",
  "CXMTUSDT","MRKUSDT","ACEUSDT","BREVUSDT","KMNOUSDT","JPMUSDT",
  "XOMUSDT","SPYUSDT","SHELLUSDT","EWZUSDT","FLRUSDT","ASTERUSDT",
  "MERLUSDT","ACUUSDT","SKRUSDT","LINEAUSDT","ATOMUSDT","ESPUSDT",
  "NOWUSDT","ZECUSDT","CROSSUSDT","FLNCUSDT","MUSDT","RAREUSDT",
  "IWMUSDT","CFXUSDT","SPCXUSDT","UNHUSDT","RESOLVUSDT","XPINUSDT",
  "EDGEUSDT","XVGUSDT","WOOUSDT","QUSDT","1000FLOKIUSDT","XAGUSDT",
  "LRCUSDT","BBXUSDT","NAORISUSDT","ICNTUSDT","PONSUSDT","TBTUSDT",
  "ANUUUSDT","XLFUSDT","JSTUSDT","AMGNUSDT","HNTUSDT","MAGICUSDT",
  "BANUSDT","HYUNDAIUSDT","FLYUSDT","ERAUSDT","HEMIUSDT","PORTALUSDT",
  "GPSUSDT","ACTUSDT","TAIKOUSDT","OKTAUSDT","REZUSDT","GDXUSDT",
  "PREDICTUSDT","ATUSDT","CYSUSDT","RIVNUSDT","BEAMUSDT","NKEUSDT",
  "ANTUSDT","TTWOUSDT","PANWUSDT","NFLXUSDT","XAUTUSDT","XAUUSDT",
  "EDENUSDT","PAXGUSDT","XANUSDT","AVAAIUSDT","ORDERUSDT","GPROUSDT",
  "BRKBUSDT","AAPLUSDT","JCTUSDT","PHAROSUSDT","ADBEUSDT","TRXUSDT",
  "UAIUSDT","EURUSDUSDT","COSTUSDT","MUBARAKUSDT","SMICUSDT","MAUSDT",
  "SOMIUSDT","GBPUSDUSDT","IBMUSDT","MCDUSDT","BABAUSDT","DNAUSDT",
  "MAGMAUSDT","USDCUSDT","USDEUSDT","EBAYUSDT","USD1USDT","HDUSDT",
  "WMTUSDT","DATAUSDT","APPSTOCKUSDT","PARTIUSDT","JDUSDT","CKBUSDT",
  "KSTRUSDT","USDJPYUSDT","TLTUSDT","LLYUSDT","BLUAIUSDT","LIGHTUSDT",
  "STRNUSDT","SHEINUSDT","SONICUSDT","TRUTHUSDT","KAIAUSDT","MEGAUSDT",
  "FHEUSDT","AWEUSDT","BSBUSDT","SHOPUSDT","BWETUSDT","BARDUSDT",
  "ANDDUSDT","CTUSDT","UNITREEUSDT","ARIAUSDT","DJTUSDT","XDPUSDT",
  "ARKUSDT","ACNUSDT","GWEIUSDT","SOONUSDT","SKYAI1USDT","ZESTUSDT",
  "IDOLUSDT","BASEDUSDT","FIGHTUSDT","SKDDUSDT","UVXYUSDT","SQQQUSDT",
  "SNDQUSDT","GRVTUSDT","PIEVERSEUSDT","DAMDUSDT","BLESSUSDT","CLOUSDT",
  "NVDUSDT","SOXSUSDT","OUSDT","CAPUSDT",
];
const SYMBOL_SET = new Set(SYMBOLS);

// Lógica pura e testável: limites de risco, BE/BE+, auto-proteção do SL.
// Sem rede, sem segredos. PnL em % é sempre sobre a margem:
// movimento de preço % = PnL % / alavancagem.

const LIMITS = {
  marginPctOptions: [1, 2, 3],
  maxMarginPct: 3,
  maxLeverage: 10,
  maxPositions: 15,
  beManualPnlPct: 0.1,
};

function trimSecret(v) {
  return typeof v === "string" ? v.trim() : "";
}

function isAllowedSymbol(symbol) {
  return SYMBOL_SET.has(String(symbol || "").trim().toUpperCase());
}

// Preço de SL que protege `protectPnlPct` de PnL (sobre a margem).
function slPriceForProtectedPnl({ side, entryPrice, leverage, protectPnlPct }) {
  const move = protectPnlPct / 100 / leverage;
  return side === "long" ? entryPrice * (1 + move) : entryPrice * (1 - move);
}

// PnL % (sobre a margem) protegido por um SL a `slPrice`. Negativo = perda.
function protectedPnlPct({ side, entryPrice, leverage, slPrice }) {
  if (!slPrice || slPrice <= 0) return null;
  const move = side === "long" ? slPrice / entryPrice - 1 : 1 - slPrice / entryPrice;
  return move * leverage * 100;
}

// BE manual: protege +0,1% de PnL. BE+: protege X% de PnL (editável).
function beSlPrice({ side, entryPrice, leverage }) {
  return slPriceForProtectedPnl({ side, entryPrice, leverage, protectPnlPct: LIMITS.beManualPnlPct });
}
function bePlusSlPrice({ side, entryPrice, leverage, protectPnlPct }) {
  if (!(protectPnlPct > 0)) throw new Error("BE+ exige percentagem de PnL a proteger maior que zero.");
  return slPriceForProtectedPnl({ side, entryPrice, leverage, protectPnlPct });
}

// Auto-proteção do SL (única automação permitida; nunca abre nem fecha):
// +10% PnL protege +1%; +50% protege +20%;
// trailing máximo -25 a partir de máximo +30% (protege máximo-25).
// Nunca piora um SL melhor.
function autoProtection({ side, entryPrice, leverage, pnlPct, peakPnlPct, currentSlPrice }) {
  const peak = Math.max(peakPnlPct ?? pnlPct, pnlPct);
  let target = null;
  if (pnlPct >= 10) target = 1;
  if (pnlPct >= 50) target = Math.max(target ?? -Infinity, 20);
  if (peak >= 30) target = Math.max(target ?? -Infinity, peak - 25);
  if (target === null) return { action: "none", reason: "abaixo dos limiares" };
  const currentProtected = protectedPnlPct({ side, entryPrice, leverage, slPrice: currentSlPrice });
  if (currentProtected !== null && currentProtected >= target) {
    return { action: "none", reason: "SL atual já protege igual ou melhor", currentProtected, target };
  }
  return {
    action: "move",
    protectPnlPct: target,
    slPrice: slPriceForProtectedPnl({ side, entryPrice, leverage, protectPnlPct: target }),
    currentProtected,
  };
}

// Validação de abertura. Devolve {ok, errors[]}. Revalidada no servidor.
function validateOpen({ symbol, side, marginPct, leverage, stopLoss, takeProfit, entryPrice, openPositions }) {
  const errors = [];
  if (!isAllowedSymbol(symbol)) errors.push(`Símbolo fora da lista final dos 592: ${symbol || "(vazio)"}`);
  if (side !== "long" && side !== "short") errors.push("Lado tem de ser long ou short.");
  if (!LIMITS.marginPctOptions.includes(Number(marginPct))) {
    errors.push("Margem tem de ser 1%, 2% ou 3% do saldo (máximo 3%).");
  }
  const lev = Number(leverage);
  if (!(lev >= 1 && lev <= LIMITS.maxLeverage)) errors.push("Alavancagem máxima é 10x.");
  if (!(Number(stopLoss) > 0)) errors.push("Stop loss é obrigatório.");
  if (Number(entryPrice) > 0 && Number(stopLoss) > 0) {
    if (side === "long" && Number(stopLoss) >= Number(entryPrice)) errors.push("SL de long tem de estar abaixo da entrada.");
    if (side === "short" && Number(stopLoss) <= Number(entryPrice)) errors.push("SL de short tem de estar acima da entrada.");
    const slDistancePct = Math.abs(Number(stopLoss) / Number(entryPrice) - 1) * 100;
    if (slDistancePct > 50) errors.push("SL demasiado longe da entrada. O SL é um preço, não uma percentagem.");
  }
  if (takeProfit !== undefined && takeProfit !== null && takeProfit !== "") {
    if (!(Number(takeProfit) > 0)) errors.push("Take profit inválido.");
    else if (Number(entryPrice) > 0) {
      if (side === "long" && Number(takeProfit) <= Number(entryPrice)) errors.push("TP de long tem de estar acima da entrada.");
      if (side === "short" && Number(takeProfit) >= Number(entryPrice)) errors.push("TP de short tem de estar abaixo da entrada.");
    }
  }
  if (Number(openPositions) >= LIMITS.maxPositions) errors.push("Máximo de 15 posições abertas atingido.");
  return { ok: errors.length === 0, errors };
}

function validateClosePercent(pct) {
  const p = Number(pct);
  return Number.isFinite(p) && p >= 1 && p <= 99;
}

// Máscara VER/OCULTAR: oculto mostra «•••• $», PnL % sempre visível.
function maskMoney(value, visible) {
  if (!visible) return "•••• $";
  const n = Number(value);
  if (!Number.isFinite(n)) return "não devolvido";
  return `${n.toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} $`;
}
function maskPct(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "não devolvido";
  return `${n >= 0 ? "+" : ""}${n.toFixed(2).replace(".", ",")}%`;
}

// Validação de initData do Telegram e token de sessão assinado (7 dias).
// WebCrypto apenas, sem dependências.

const enc = new TextEncoder();

async function hmacSha256(keyBytes, data) {
  const key = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return new Uint8Array(sig);
}
function toHex(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function b64url(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64urlDecode(str) {
  const s = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "=".repeat((4 - (s.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

// Devolve {ok, user, authDate} ou {ok:false, reason}. Validade do initData: 1 dia
// (a sessão de 7 dias é o token nosso, emitido depois desta validação).
async function validateInitData(initData, botToken, nowSec = Math.floor(Date.now() / 1000)) {
  if (!initData || !botToken) return { ok: false, reason: "initData ou token em falta" };
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return { ok: false, reason: "hash em falta" };
  params.delete("hash");
  const checkString = [...params.entries()].sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`).join("\n");
  const secretKey = await hmacSha256(enc.encode("WebAppData"), botToken);
  const computed = toHex(await hmacSha256(secretKey, checkString));
  if (!timingSafeEqual(computed, hash.toLowerCase())) return { ok: false, reason: "assinatura inválida" };
  const authDate = Number(params.get("auth_date"));
  if (!authDate || nowSec - authDate > 86400 || authDate - nowSec > 300) {
    return { ok: false, reason: "auth_date fora de validade" };
  }
  let user = null;
  try { user = JSON.parse(params.get("user") || "null"); } catch { /* fica null */ }
  if (!user || !user.id) return { ok: false, reason: "utilizador em falta no initData" };
  return { ok: true, user, authDate };
}

const SESSION_TTL_SEC = 7 * 24 * 3600;

async function issueSession(userId, secret, nowSec = Math.floor(Date.now() / 1000)) {
  const payload = { uid: String(userId), exp: nowSec + SESSION_TTL_SEC };
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = b64url(await hmacSha256(enc.encode(secret), body));
  return `${body}.${sig}`;
}

async function verifySession(token, secret, nowSec = Math.floor(Date.now() / 1000)) {
  if (!token || !secret) return { ok: false, reason: "sessão em falta" };
  const [body, sig] = String(token).split(".");
  if (!body || !sig) return { ok: false, reason: "sessão malformada" };
  const expected = b64url(await hmacSha256(enc.encode(secret), body));
  if (!timingSafeEqual(expected, sig)) return { ok: false, reason: "assinatura de sessão inválida" };
  let payload;
  try { payload = JSON.parse(new TextDecoder().decode(b64urlDecode(body))); }
  catch { return { ok: false, reason: "sessão ilegível" }; }
  if (!payload.exp || payload.exp < nowSec) return { ok: false, reason: "sessão expirada" };
  return { ok: true, userId: String(payload.uid), exp: payload.exp };
}

// Cliente Bybit V5 Demo Trading. Ambiente bloqueado em demo por código:
// a base é uma constante, não há caminho para a conta real neste ficheiro.
const ENVIRONMENT = "demo";
const BYBIT_BASE = "https://api-demo.bybit.com";

const encB = new TextEncoder();

async function sign(secret, payload) {
  const key = await crypto.subtle.importKey("raw", encB.encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, encB.encode(payload));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

class BybitDemo {
  constructor(apiKey, apiSecret, fetchFn = (...args) => fetch(...args)) {
    this.apiKey = (apiKey || "").trim();
    this.apiSecret = (apiSecret || "").trim();
    this.fetch = fetchFn;
  }
  get hasKeys() { return Boolean(this.apiKey && this.apiSecret); }

  async request(method, path, params = {}) {
    if (!this.hasKeys) throw new Error("Chaves Demo Trading em falta no backend.");
    const timestamp = String(Date.now());
    const recvWindow = "5000";
    let url = BYBIT_BASE + path;
    let body = "";
    let signPayload;
    if (method === "GET") {
      const qs = new URLSearchParams(params).toString();
      if (qs) url += "?" + qs;
      signPayload = timestamp + this.apiKey + recvWindow + qs;
    } else {
      body = JSON.stringify(params);
      signPayload = timestamp + this.apiKey + recvWindow + body;
    }
    const signature = await sign(this.apiSecret, signPayload);
    const res = await this.fetch(url, {
      method,
      headers: {
        "X-BAPI-API-KEY": this.apiKey,
        "X-BAPI-TIMESTAMP": timestamp,
        "X-BAPI-RECV-WINDOW": recvWindow,
        "X-BAPI-SIGN": signature,
        "Content-Type": "application/json",
      },
      body: method === "GET" ? undefined : body,
    });
    const data = await res.json().catch(() => null);
    if (!data) throw new Error(`Bybit Demo respondeu HTTP ${res.status} sem JSON.`);
    if (data.retCode !== 0) {
      throw new Error(`Bybit Demo retCode=${data.retCode} ${data.retMsg || ""}`.trim());
    }
    return data.result;
  }

  // Leitura
  walletBalance() {
    return this.request("GET", "/v5/account/wallet-balance", { accountType: "UNIFIED" });
  }
  positions() {
    return this.request("GET", "/v5/position/list", { category: "linear", settleCoin: "USDT" });
  }
  openOrders() {
    return this.request("GET", "/v5/order/realtime", { category: "linear", settleCoin: "USDT" });
  }
  closedPnl(limit = 100) {
    return this.request("GET", "/v5/position/closed-pnl", { category: "linear", limit: String(limit) });
  }
  ticker(symbol) {
    return this.request("GET", "/v5/market/tickers", { category: "linear", symbol });
  }
  instrument(symbol) {
    return this.request("GET", "/v5/market/instruments-info", { category: "linear", symbol });
  }

  // Execução (só chamada atrás da flag de execução, ver index.js)
  setLeverage(symbol, leverage) {
    return this.request("POST", "/v5/position/set-leverage", {
      category: "linear", symbol,
      buyLeverage: String(leverage), sellLeverage: String(leverage),
    });
  }
  placeOrder(order) {
    return this.request("POST", "/v5/order/create", { category: "linear", ...order });
  }
  setTradingStop({ symbol, stopLoss, takeProfit }) {
    const body = { category: "linear", symbol, positionIdx: 0, tpslMode: "Full" };
    if (stopLoss !== undefined) body.stopLoss = String(stopLoss);
    if (takeProfit !== undefined) body.takeProfit = String(takeProfit);
    return this.request("POST", "/v5/position/trading-stop", body);
  }
}

// Backend Cloudflare Worker do bot privado de trading (Bybit Demo Trading).
// Fail-closed: sem segredos, sem sessão válida ou sem dono confirmado,
// não lê nem executa nada. Conta real bloqueada por código: a base da
// Bybit é a constante demo em bybit.js e não existe flag para real.
// Execução desligada por omissão: EXECUTION_ENABLED tem de ser "true".

// Estado em memória do isolate. Produção: mover fila, erros, idempotência e
// histórico para KV ou Durable Objects (ver README). Nada disto guarda segredos.
const errors = [];            // últimas 20 falhas, nada silencioso
const queue = [];             // fila de ações (ponte segura)
const actionsById = new Map();
const idempotency = new Map(); // chave -> actionId (execução uma só vez)
const peakPnl = new Map();     // symbol -> pico de PnL % (auto-proteção)
let processing = false;
let seq = 0;

function recordError(where, message) {
  errors.unshift({ at: new Date().toISOString(), where, message: String(message) });
  if (errors.length > 20) errors.length = 20;
}

function config(env) {
  return {
    botToken: trimSecret(env.TELEGRAM_BOT_TOKEN),
    ownerId: trimSecret(env.OWNER_TELEGRAM_ID),
    bybitKey: trimSecret(env.BYBIT_DEMO_API_KEY),
    bybitSecret: trimSecret(env.BYBIT_DEMO_API_SECRET),
    miniappUrl: trimSecret(env.MINIAPP_URL),
    webhookSecret: trimSecret(env.TELEGRAM_WEBHOOK_SECRET),
    executionEnabled: trimSecret(env.EXECUTION_ENABLED) === "true",
    readEnabled: trimSecret(env.READ_ENABLED) === "true",
  };
}

const CORS = {
  "Access-Control-Allow-Origin": "https://ferreirafabiano.github.io",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json", ...CORS },
  });
}
function fail(status, message, where) {
  if (where) recordError(where, message);
  return json({ ok: false, error: message }, status);
}

// 401 = token/initData/sessão inválidos. 403 = dono errado ou função desligada.
async function authenticate(request, cfg) {
  if (!cfg.botToken || !cfg.ownerId) {
    return { error: fail(503, "Backend sem segredos configurados (fail-closed).", "auth") };
  }
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const session = await verifySession(token, cfg.botToken);
  if (!session.ok) return { error: fail(401, `Sessão inválida: ${session.reason}.`, "auth") };
  if (session.userId !== cfg.ownerId) return { error: fail(403, "Utilizador não é o dono do bot.", "auth") };
  return { userId: session.userId };
}

function sessionStatus(cfg) {
  return {
    ok: true,
    environment: ENVIRONMENT,
    backend: true,
    ownerConfirmed: true,
    executionEnabled: cfg.executionEnabled,
    readEnabled: cfg.readEnabled,
    hasBybitKeys: Boolean(cfg.bybitKey && cfg.bybitSecret),
    banner: cfg.executionEnabled
      ? "BACKEND ligado · dono confirmado · EXECUÇÃO DEMO LIGADA"
      : "BACKEND ligado · dono confirmado · sem execução",
  };
}

async function handleSessionPost(request, cfg) {
  if (!cfg.botToken || !cfg.ownerId) {
    return fail(503, "Backend sem segredos configurados (fail-closed).", "session");
  }
  const body = await request.json().catch(() => ({}));
  const initData = typeof body.initData === "string" ? body.initData : "";
  const v = await validateInitData(initData, cfg.botToken);
  if (!v.ok) return fail(401, `initData inválido: ${v.reason}. Token do bot errado ou trocado?`, "session");
  if (String(v.user.id) !== cfg.ownerId) {
    return fail(403, "ID do Telegram não é o dono configurado (OWNER_TELEGRAM_ID).", "session");
  }
  const sessionToken = await issueSession(v.user.id, cfg.botToken);
  return json({ ...sessionStatus(cfg), sessionToken, sessionDays: 7 });
}

function normalizePositions(result) {
  const list = (result && result.list) || [];
  return list.filter((p) => Number(p.size) > 0).map((p) => {
    const side = p.side === "Buy" ? "long" : "short";
    const entry = Number(p.avgPrice);
    const mark = Number(p.markPrice);
    const lev = Number(p.leverage) || 1;
    const pnlPct = entry > 0
      ? ((side === "long" ? mark / entry - 1 : 1 - mark / entry) * lev * 100)
      : null;
    const sl = Number(p.stopLoss) || 0;
    return {
      symbol: p.symbol, side, size: p.size, entryPrice: entry, markPrice: mark,
      leverage: lev, margin: p.positionIM ?? null,
      unrealisedPnl: p.unrealisedPnl ?? null, pnlPct,
      stopLoss: sl || null,
      slConfirmed: sl > 0, // selo confirmado/não confirmado na app
      takeProfit: Number(p.takeProfit) || null,
      liquidationPrice: p.liqPrice ?? null,
    };
  });
}


function accountBalance(account) {
  const coins = (account && account.coin) || [];
  const usdt = coins.find((c) => c.coin === "USDT") || {};
  const pick = (...vals) => {
    for (const v of vals) { const n = Number(v); if (Number.isFinite(n) && n > 0) return String(n); }
    return null;
  };
  return {
    totalEquity: pick(account.totalEquity, usdt.equity, account.totalWalletBalance, usdt.walletBalance),
    totalAvailableBalance: pick(account.totalAvailableBalance, usdt.availableToWithdraw, usdt.equity, account.totalEquity),
    totalWalletBalance: pick(account.totalWalletBalance, usdt.walletBalance),
  };
}

async function handleState(cfg) {
  if (!cfg.readEnabled) return fail(403, "Leitura desligada no backend (READ_ENABLED).", "state");
  if (!cfg.bybitKey || !cfg.bybitSecret) return fail(403, "Chaves Demo Trading em falta no backend.", "state");
  const bybit = new BybitDemo(cfg.bybitKey, cfg.bybitSecret);
  try {
    const [wallet, positions, orders, closed] = await Promise.all([
      bybit.walletBalance(), bybit.positions(), bybit.openOrders(), bybit.closedPnl(100),
    ]);
    const account = ((wallet && wallet.list) || [])[0] || {};
    const pos = normalizePositions(positions);
    // Auto-proteção: regista picos e propõe movimentos de SL. Só executa o
    // movimento se a execução estiver ligada; nunca abre nem fecha.
    const protections = [];
    for (const p of pos) {
      const peak = Math.max(peakPnl.get(p.symbol) ?? p.pnlPct ?? 0, p.pnlPct ?? 0);
      peakPnl.set(p.symbol, peak);
      const decision = autoProtection({
        side: p.side, entryPrice: p.entryPrice, leverage: p.leverage,
        pnlPct: p.pnlPct ?? 0, peakPnlPct: peak, currentSlPrice: p.stopLoss,
      });
      if (decision.action === "move") {
        protections.push({ symbol: p.symbol, protectPnlPct: decision.protectPnlPct, slPrice: decision.slPrice, applied: false });
        if (cfg.executionEnabled) {
          try {
            await bybit.setTradingStop({ symbol: p.symbol, stopLoss: decision.slPrice });
            protections[protections.length - 1].applied = true;
          } catch (e) { recordError("auto-proteção", `${p.symbol}: ${e.message}`); }
        }
      }
    }
    const history = (((closed && closed.list) || [])).map((h) => ({
      symbol: h.symbol, side: h.side, qty: h.qty,
      entryPrice: h.avgEntryPrice ?? null, exitPrice: h.avgExitPrice ?? null,
      closedPnl: h.closedPnl ?? null, createdTime: h.createdTime ?? null,
      updatedTime: h.updatedTime ?? null, orderId: h.orderId ?? null,
    }));
    return json({
      ok: true, environment: ENVIRONMENT, executionEnabled: cfg.executionEnabled,
      balance: accountBalance(account),
      positions: pos,
      openOrders: ((orders && orders.list) || []).map((o) => ({
        symbol: o.symbol, side: o.side, orderType: o.orderType, qty: o.qty,
        price: o.price, triggerPrice: o.triggerPrice ?? null,
        stopOrderType: o.stopOrderType ?? null, orderStatus: o.orderStatus,
      })),
      history, protections,
      errors: errors.slice(0, 20),
      limits: LIMITS,
    });
  } catch (e) {
    return fail(502, `Leitura Bybit Demo falhou: ${e.message}`, "state");
  }
}

// --- Execução (atrás da flag; revalidação completa no servidor) ---

function roundToStep(value, step) {
  const s = Number(step);
  if (!(s > 0)) return value;
  const decimals = (String(step).split(".")[1] || "").length;
  return Number((Math.floor(value / s) * s).toFixed(decimals));
}

async function executeAction(cfg, action) {
  const bybit = new BybitDemo(cfg.bybitKey, cfg.bybitSecret);
  const a = action.payload;
  const positions = normalizePositions(await bybit.positions());
  const find = (sym) => positions.find((p) => p.symbol === sym);

  if (a.type === "open") {
    const ticker = await bybit.ticker(a.symbol);
    const last = Number((((ticker || {}).list || [])[0] || {}).lastPrice);
    if (Number(a.stopLossPct) > 0) {
      const pct = Number(a.stopLossPct);
      if (!(pct >= 0.1 && pct <= 50)) throw new Error("SL em % tem de estar entre 0,1% e 50%.");
      a.stopLoss = a.side === "long" ? last * (1 - pct / 100) : last * (1 + pct / 100);
    }
    const check = validateOpen({ ...a, entryPrice: last, openPositions: positions.length });
    if (!check.ok) throw new Error(check.errors.join(" "));
    const wallet = await bybit.walletBalance();
    const account = ((wallet && wallet.list) || [])[0] || {};
    const balance = Number(accountBalance(account).totalAvailableBalance);
    if (!(balance > 0)) throw new Error("Saldo demo não devolvido pela Bybit.");
    const margin = balance * (Number(a.marginPct) / 100);
    const notional = margin * Number(a.leverage);
    const inst = await bybit.instrument(a.symbol);
    const spec = (((inst || {}).list || [])[0]) || {};
    const lot = spec.lotSizeFilter || {};
    let qty = roundToStep(notional / last, lot.qtyStep);
    if (qty < Number(lot.minOrderQty || 0)) throw new Error(`Quantidade abaixo do mínimo (${lot.minOrderQty}).`);
    if (qty * last < Number(lot.minNotionalValue || 0)) throw new Error(`Notional abaixo do mínimo (${lot.minNotionalValue} USDT).`);
    await bybit.setLeverage(a.symbol, a.leverage).catch((e) => {
      if (!/not modified/i.test(e.message)) throw e;
    });
    const order = {
      symbol: a.symbol, side: a.side === "long" ? "Buy" : "Sell",
      orderType: "Market", qty: String(qty), positionIdx: 0,
      stopLoss: String(a.stopLoss), slTriggerBy: "LastPrice", tpslMode: "Full",
      orderLinkId: action.idempotencyKey.slice(0, 36),
    };
    if (a.takeProfit) { order.takeProfit = String(a.takeProfit); order.tpTriggerBy = "LastPrice"; }
    const placed = await bybit.placeOrder(order);
    // Verificar o SL anexado; se não confirmar, stop autónomo imediato.
    let slConfirmed = false;
    for (let i = 0; i < 3 && !slConfirmed; i++) {
      const now = normalizePositions(await bybit.positions());
      const p = now.find((x) => x.symbol === a.symbol);
      slConfirmed = Boolean(p && p.stopLoss > 0);
      if (!slConfirmed) await new Promise((r) => setTimeout(r, 700));
    }
    if (!slConfirmed) {
      try {
        await bybit.setTradingStop({ symbol: a.symbol, stopLoss: a.stopLoss });
        slConfirmed = true;
      } catch (e) {
        recordError("SL abertura", `${a.symbol}: SL anexado não confirmou e stop autónomo falhou: ${e.message}`);
      }
    }
    return { orderId: placed.orderId ?? null, symbol: a.symbol, qty: String(qty), slConfirmed };
  }

  const closeOne = async (p, pct) => {
    let qty = Number(p.size);
    if (pct < 100) {
      const inst = await bybit.instrument(p.symbol);
      const spec = (((inst || {}).list || [])[0]) || {};
      const step = (spec.lotSizeFilter || {}).qtyStep;
      qty = roundToStep(Number(p.size) * pct / 100, step);
    }
    if (!(qty > 0)) throw new Error(`Quantidade de fecho inválida em ${p.symbol}.`);
    const placed = await bybit.placeOrder({
      symbol: p.symbol, side: p.side === "long" ? "Sell" : "Buy",
      orderType: "Market", qty: String(qty), reduceOnly: true, positionIdx: 0,
      orderLinkId: `${action.idempotencyKey}-${p.symbol}`.slice(0, 36),
    });
    return { symbol: p.symbol, qty: String(qty), orderId: placed.orderId ?? null };
  };

  if (a.type === "close" || a.type === "closePercent") {
    const p = find(a.symbol);
    if (!p) throw new Error(`Sem posição aberta em ${a.symbol}.`);
    const pct = a.type === "close" ? 100 : Number(a.percent);
    if (!validateClosePercent(pct) && pct !== 100) throw new Error("Fechar % tem de ser entre 1% e 99%.");
    return closeOne(p, pct);
  }
  if (a.type === "closePositives") {
    const targets = positions.filter((p) => (p.pnlPct ?? 0) > 0);
    const done = [];
    for (const p of targets) done.push(await closeOne(p, 100));
    return { closed: done, count: done.length };
  }
  if (a.type === "closeAll") {
    const done = [];
    for (const p of positions) done.push(await closeOne(p, 100));
    return { closed: done, count: done.length };
  }
  if (a.type === "setBE" || a.type === "setBEPlus" || a.type === "setSL") {
    const p = find(a.symbol);
    if (!p) throw new Error(`Sem posição aberta em ${a.symbol}.`);
    let sl;
    if (a.type === "setBE") {
      if (!(p.pnlPct > 0.1)) throw new Error(`PnL atual ${p.pnlPct.toFixed(2)}% ainda não permite BE 0,1%.`);
      sl = beSlPrice(p);
    } else if (a.type === "setBEPlus") {
      const protect = Number(a.protectPnlPct);
      if (!(protect > 0)) throw new Error("Indica a % de PnL a proteger.");
      if (!(protect < p.pnlPct)) throw new Error(`BE+ ${protect}% acima do PnL atual ${p.pnlPct.toFixed(2)}%. Escolhe menos que o PnL atual.`);
      sl = bePlusSlPrice({ ...p, protectPnlPct: protect });
    }
    else {
      sl = Number(a.stopLoss);
      if (!(sl > 0)) throw new Error("SL inválido.");
    }
    await bybit.setTradingStop({ symbol: p.symbol, stopLoss: sl });
    return { symbol: p.symbol, stopLoss: sl, slConfirmed: true };
  }
  throw new Error(`Tipo de ação desconhecido: ${a.type}`);
}

async function processQueue(cfg) {
  if (processing) return;
  processing = true;
  try {
    while (queue.length) {
      const action = queue[0];
      action.status = "running";
      try {
        action.result = await executeAction(cfg, action);
        action.status = "done";
      } catch (e) {
        action.status = "error";
        action.error = e.message;
        recordError(`ação ${action.payload.type}`, e.message);
      }
      action.finishedAt = new Date().toISOString();
      queue.shift();
    }
  } finally { processing = false; }
}

async function handleActionPost(request, cfg) {
  if (!cfg.executionEnabled) {
    return fail(403, "Execução desligada no backend (EXECUTION_ENABLED=false). Nada foi executado.", "actions");
  }
  if (!cfg.bybitKey || !cfg.bybitSecret) return fail(403, "Chaves Demo Trading em falta no backend.", "actions");
  const body = await request.json().catch(() => ({}));
  if (body.confirm !== true) return fail(400, "Confirmação explícita em falta (confirm=true).", "actions");
  const idempotencyKey = trimSecret(body.idempotencyKey);
  if (!idempotencyKey) return fail(400, "Chave de idempotência em falta.", "actions");
  if (idempotency.has(idempotencyKey)) {
    const existing = actionsById.get(idempotency.get(idempotencyKey));
    return json({ ok: true, duplicate: true, action: publicAction(existing) });
  }
  const action = {
    id: `act-${++seq}-${Date.now()}`,
    idempotencyKey, payload: body.action || {},
    status: "queued", createdAt: new Date().toISOString(),
    result: null, error: null, finishedAt: null,
  };
  actionsById.set(action.id, action);
  idempotency.set(idempotencyKey, action.id);
  queue.push(action);
  // Ponte segura: fila + poll autenticado. Executamos dentro do pedido,
  // senão o Worker pode terminar antes de a fila avançar.
  await processQueue(cfg).catch((e) => recordError("fila", e.message));
  return json({ ok: true, action: publicAction(action) }, 202);
}

function publicAction(a) {
  if (!a) return null;
  return {
    id: a.id, type: a.payload.type, status: a.status,
    createdAt: a.createdAt, finishedAt: a.finishedAt,
    result: a.result, error: a.error,
  };
}

// --- Telegram webhook: /app com botão inline web_app (traz initData) ---
async function handleWebhook(request, cfg) {
  if (cfg.webhookSecret) {
    const given = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
    if (given !== cfg.webhookSecret) return fail(401, "Webhook secret inválido.", "webhook");
  }
  const update = await request.json().catch(() => ({}));
  const msg = update.message || update.edited_message;
  if (!msg || !msg.from) return json({ ok: true });
  if (!cfg.ownerId || String(msg.from.id) !== cfg.ownerId) return json({ ok: true }); // privado: ignora terceiros
  const text = (msg.text || "").trim();
  if (text === "/app" || text === "/start") {
    if (!cfg.botToken) { recordError("webhook", "TELEGRAM_BOT_TOKEN em falta."); return json({ ok: true }); }
    const payload = cfg.miniappUrl
      ? {
          chat_id: msg.chat.id, text: "Trading Bybit Demo. Toca para abrir:",
          reply_markup: { inline_keyboard: [[{ text: "Abrir Mini App", web_app: { url: cfg.miniappUrl } }]] },
        }
      : { chat_id: msg.chat.id, text: "MINIAPP_URL ainda não configurada no Worker." };
    const res = await fetch(`https://api.telegram.org/bot${cfg.botToken}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((e) => { recordError("webhook", e.message); return null; });
    if (res && !res.ok) recordError("webhook", `sendMessage HTTP ${res.status}`);
  }
  return json({ ok: true });
}

async function handleRequest(request, env) {
  const cfg = config(env || {});
  const url = new URL(request.url);
  const path = url.pathname;
  try {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (path === "/telegram/webhook" && request.method === "POST") return handleWebhook(request, cfg);
    if (path === "/api/session" && request.method === "POST") return handleSessionPost(request, cfg);
    if (path === "/health") return json({ ok: true, environment: ENVIRONMENT, executionEnabled: cfg.executionEnabled, readEnabled: cfg.readEnabled, hasBotToken: !!cfg.botToken, hasOwnerId: !!cfg.ownerId, hasMiniappUrl: !!cfg.miniappUrl, hasBybitKey: !!cfg.bybitKey, hasBybitSecret: !!cfg.bybitSecret });

    const auth = await authenticate(request, cfg);
    if (auth.error) return auth.error;

    if (path === "/api/session" && request.method === "GET") return json(sessionStatus(cfg));
    if (path === "/api/state" && request.method === "GET") return handleState(cfg);
    if (path === "/api/errors" && request.method === "GET") return json({ ok: true, errors: errors.slice(0, 20) });
    if (path === "/api/actions" && request.method === "POST") return handleActionPost(request, cfg);
    const m = path.match(/^\/api\/actions\/([\w-]+)$/);
    if (m && request.method === "GET") {
      const action = actionsById.get(m[1]);
      if (!action) return fail(404, "Ação não encontrada.", "poll");
      return json({ ok: true, action: publicAction(action) });
    }
    return fail(404, "Rota não encontrada.", "router");
  } catch (e) {
    return fail(500, `Erro interno: ${e.message}`, "router");
  }
}

export default {
  fetch(request, env) { return handleRequest(request, env); },
};
