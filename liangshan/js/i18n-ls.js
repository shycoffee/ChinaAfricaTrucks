/**
 * Trilingual (EN / FR / ZH) Executive Translation Engine for Liangshan Portal
 */

window.LS_I18N = {
  current: localStorage.getItem("ls_lang") || "en",

  dict: {
    en: {
      "top.base": "Shandong Liangshan · China's #1 Trailer & Used Heavy-Truck Base",
      "top.port": "Direct FOB / CIF Export from Qingdao Port",
      "top.mainsite": "Main Trailer Catalogue",
      "nav.hub": "Liangshan Hub",
      "nav.trailers": "Trailer Manufacturing",
      "nav.refurb": "8-Step Reman",
      "nav.inventory": "Ready Stock",
      "nav.tiktok": "TikTok Videos",
      "nav.export": "Africa Shipping",
      "nav.whatsapp": "WhatsApp Quote",
      "hero.kicker": "Liangshan Manufacturing · Remanufacturing · Africa Direct Export",
      "hero.title1": "Half the Price.",
      "hero.title2": "New-Truck Quality.",
      "hero.title3": "Factory-Built Liangshan Trailers.",
      "hero.lead": "Source 1,000+ ready-stock refurbished HOWO, SHACMAN, FAW, FOTON & DONGFENG heavy trucks alongside custom Q345B/T700 semi-trailers — verified by named live video and shipped direct from Qingdao Port to 12+ African ports.",
      "hero.cta.stock": "Browse Ready Stock (18+)",
      "hero.cta.videos": "Watch 16 TikTok Videos",
      "hero.cta.wa": "Chat with Export Advisor",
      "hero.footnote": "*Save up to 40%–50% compared with brand-new equivalents in China. Every refurbished truck undergoes an 8-step mechanical rebuild, loaded road test, and 38-point export inspection.",
      "metric.stock": "Ready Yard Units in Liangshan",
      "metric.steps": "Factory Reman Standard",
      "metric.lines": "Semi-Trailer Production Lines",
      "metric.ports": "Direct African Port Corridors",
      "pillars.tag": "Integrated Liangshan Supply Chain",
      "pillars.title": "Four Industrial Capabilities Under One Accountable Team",
      "pillars.sub": "From automated submerged-arc trailer beam welding to full Weichai/Cummins engine rebuilds and port clearance documentation.",
      "showroom.tag": "Verified Stock & Factory Builds",
      "showroom.title": "Featured Refurbished Heavy Trucks & Liangshan Trailers",
      "showroom.sub": "Reference FOB Qingdao pricing with transparent mechanical specifications. Bundle a tractor head with a new Liangshan trailer in one shipment.",
      "reman.tag": "Refurbished ≠ Just Repainted",
      "reman.title": "Our 8-Step Liangshan Mechanical Remanufacturing Standard",
      "reman.sub": "Every export truck is stripped, mechanically rebuilt, sandblasted, road-tested under load, and verified by live video before final balance payment.",
      "tiktok.tag": "Official @ChinaAfricaTrucks Video Matrix",
      "tiktok.title": "Inside Liangshan: Watch Real Yard, Engine Rebuild & Port Loading",
      "tiktok.sub": "Tap any 9:16 vertical reel to inspect our workshop bays, HOWO/Shacman road tests, and Qingdao Port RoRo vessel loading.",
      "calc.tag": "2026 Dual-Compliance & Ocean Freight Engine",
      "calc.title": "Africa 12-Port CIF Freight & Import Rule Estimator",
      "calc.sub": "Check LHD/RHD steering laws, age caps, mandatory SONCAP/PVoC/BSC/BESC/FERI/CNCA certificates, and baseline Qingdao sea freight in seconds.",
      "trust.tag": "Zero-Scam Export Verification",
      "trust.title": "Five Concrete Proofs Before You Pay Your Balance",
      "rfq.tag": "7×24 Export Desk · English / Français / 中文",
      "rfq.title": "Request an Official FOB / CIF Quotation or Live Video Inspection",
      "rfq.sub": "Share your target truck/trailer model, quantity, and destination port. Receive matched stock videos and a formal specification sheet within hours."
    },
    fr: {
      "top.base": "Shandong Liangshan · Base N°1 de Semi-Remorques & Camions Rénovés en Chine",
      "top.port": "Export Direct FOB / CIF depuis le Port de Qingdao",
      "top.mainsite": "Catalogue Principal",
      "nav.hub": "Pôle Liangshan",
      "nav.trailers": "Fabrication Remorques",
      "nav.refurb": "Rénovation 8 Étapes",
      "nav.inventory": "Stock Disponible",
      "nav.tiktok": "Vidéos TikTok",
      "nav.export": "Export Afrique",
      "nav.whatsapp": "Devis WhatsApp",
      "hero.kicker": "Fabrication à Liangshan · Rénovation Usine · Export Direct Afrique",
      "hero.title1": "Moitié Prix.",
      "hero.title2": "Qualité Camion Neuf.",
      "hero.title3": "Semi-Remorques d'Usine Liangshan.",
      "hero.lead": "Plus de 1 000 camions lourds rénovés HOWO, SHACMAN, FAW, FOTON & DONGFENG et semi-remorques neuves sur mesure en acier Q345B/T700 — inspectés par vidéo en direct à votre nom et expédiés depuis Qingdao vers 12+ ports africains.",
      "hero.cta.stock": "Voir le Stock (18+ Modèles)",
      "hero.cta.videos": "Voir 16 Vidéos TikTok",
      "hero.cta.wa": "Parler à un Conseiller",
      "hero.footnote": "*Économisez jusqu'à 40 %–50 % par rapport au prix neuf en Chine. Chaque camion rénové passe par une révision mécanique en 8 étapes, un essai routier en charge et un rapport d'inspection.",
      "metric.stock": "Unités en Stock à Liangshan",
      "metric.steps": "Standard de Rénovation Usine",
      "metric.lines": "Lignes de Semi-Remorques",
      "metric.ports": "Ports Africains Desservis",
      "pillars.tag": "Chaîne Industrielle Intégrée de Liangshan",
      "pillars.title": "Quatre Pôles Industriels avec une Équipe Unique",
      "pillars.sub": "Du soudage robotisé des poutres de semi-remorques à la révision complète des moteurs Weichai/Cummins et aux certificats BSC/BESC/FERI.",
      "showroom.tag": "Stock Vérifié & Fabrication Sur Mesure",
      "showroom.title": "Camions Lourds Rénovés & Semi-Remorques de Liangshan",
      "showroom.sub": "Prix indicatifs FOB Qingdao avec fiches techniques transparentes. Combinez tracteur routier et semi-remorque neuve dans un seul envoi.",
      "reman.tag": "Rénové ≠ Simplement Repeint",
      "reman.title": "Notre Standard de Rénovation Mécanique en 8 Étapes",
      "reman.sub": "Chaque camion est démonté, révisé mécaniquement, sablé, testé sur route en charge et vérifié par appel vidéo avant le solde.",
      "tiktok.tag": "Vidéos Officielles @ChinaAfricaTrucks",
      "tiktok.title": "Au Cœur de Liangshan : Parc, Atelier Moteur & Embarquement RoRo",
      "tiktok.sub": "Cliquez sur une vidéo verticale 9:16 pour voir nos ateliers, nos essais HOWO/Shacman et le chargement au port de Qingdao.",
      "calc.tag": "Conformité Douanière 2026 & Fret Maritime",
      "calc.title": " Simulateur Fret CIF & Réglementation pour 12 Ports Africains",
      "calc.sub": "Vérifiez instantanément la conduite LHD/RHD, la limite d'âge, les certificats BSC/BESC/FERI/CODINORM/SONCAP/PVoC et le fret maritime.",
      "trust.tag": "Garantie Anti-Arnaque & Transparence",
      "trust.title": "Cinq Preuves Vérifiables Avant le Paiement du Solde",
      "rfq.tag": "Bureau Export 7j/7 · Français / English / 中文",
      "rfq.title": "Demander un Devis Officiel FOB / CIF ou une Inspection Vidéo",
      "rfq.sub": "Indiquez le modèle souhaité, la quantité et le port de destination (Abidjan, Dakar, Douala, Matadi, Lagos, Tema...). Réponse rapide sur WhatsApp."
    },
    zh: {
      "top.base": "中国山东梁山 · 全国最大半挂车智造与二手商用车翻新出口基地",
      "top.port": "青岛港直发 FOB / CIF 滚装船 · 框架箱 · 散杂货船",
      "top.mainsite": "返回主站目录",
      "nav.hub": "梁山出口中心",
      "nav.trailers": "梁山挂车制造",
      "nav.refurb": "重卡八步翻新",
      "nav.inventory": "在售现车库",
      "nav.tiktok": "TikTok视频专区",
      "nav.export": "非洲海运合规",
      "nav.whatsapp": "WhatsApp询价",
      "hero.kicker": "山东梁山源头产业带 · 半挂车制造 · 重卡工厂级翻新 · 非洲直发",
      "hero.title1": "一半的价格，",
      "hero.title2": "全新重卡的品质，",
      "hero.title3": "梁山源头工厂定制半挂车。",
      "hero.lead": "常备 1,000+ 台中国重汽 HOWO、陕汽 SHACMAN、一汽解放、福田欧曼、东风天龙整备翻新现车，协同梁山 Q345B/T700 高强钢半挂车智造产线——支持客户署名实时视频验车，青岛港直达非洲 12+ 核心港口。",
      "hero.cta.stock": "浏览现车与挂车 (18+)",
      "hero.cta.videos": "观看 16 条 TikTok 实景视频",
      "hero.cta.wa": "联系出口顾问 (WhatsApp)",
      "hero.footnote": "*相比国内同配置新车最高节省 40%–50% 购车成本。每台出口翻新重卡均执行 8 步标准机械整备、重载路试及 38 项出厂检测。",
      "metric.stock": "梁山基地常备现车",
      "metric.steps": "工厂级标准翻新工序",
      "metric.lines": "专用半挂车智造产线",
      "metric.ports": "直达非洲主力港口",
      "pillars.tag": "山东梁山全产业链优势",
      "pillars.title": "四大核心业务板块 · 一站式交付非洲车队",
      "pillars.sub": "从埋弧自动焊半挂车大梁产线，到潍柴/康明斯发动机拆解大修、喷砂烤漆与出口清关单证全流程闭环。",
      "showroom.tag": "源头现车与定制挂车",
      "showroom.title": "热门翻新重卡与梁山半挂车精选目录",
      "showroom.sub": "公开透明的青岛港 FOB 参考价与整备清单，支持牵引车头 + 梁山全新半挂车组合配载发运。",
      "reman.tag": "真机械大修 ≠ 简单喷漆翻新",
      "reman.title": "梁山工厂级二手重卡「八步再制造」标准",
      "reman.sub": "每台车均经车架探伤筛选、发动机/变速箱/车桥拆解检修、全车电路制动换新、喷砂烤漆与重载路试。",
      "tiktok.tag": "TikTok @ChinaAfricaTrucks 官方同源视频矩阵",
      "tiktok.title": "直击梁山一线：千台车场、发动机大修与青岛港滚装装船",
      "tiktok.sub": "点击任意 9:16 竖屏短视频，沉浸式查看车间拆解、HOWO/陕汽试车及港口实况。",
      "calc.tag": "2026 中非双重合规与海运费测算引擎",
      "calc.title": "非洲 12 大港口海运参考价与进口法规速查",
      "calc.sub": "一键查询目标国左舵/右舵法规、车龄限制、SONCAP/PVoC/BSC/BESC/FERI/CNCA 清关认证及青岛港海运周期。",
      "trust.tag": "五大防诈骗信任背书",
      "trust.title": "付尾款前可逐项核验的五重真实证据",
      "rfq.tag": "7×24 小时外贸专线 · 英 / 法 / 中三语响应",
      "rfq.title": "获取官方 FOB / CIF 报价单或预约实时视频验车",
      "rfq.sub": "填写所需车型、数量与目的港，即刻获取匹配现车绕车视频与详细配置报价单。"
    }
  },

  apply(lang) {
    if (!this.dict[lang]) lang = "en";
    this.current = lang;
    localStorage.setItem("ls_lang", lang);
    document.documentElement.lang = lang;
    const map = this.dict[lang];
    document.querySelectorAll("[data-ls-i18n]").forEach((el) => {
      const k = el.getAttribute("data-ls-i18n");
      if (map[k]) {
        el.textContent = map[k];
      }
    });
    document.querySelectorAll(".ls-lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  },

  init() {
    document.querySelectorAll(".ls-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => this.apply(btn.getAttribute("data-lang")));
    });
    this.apply(this.current);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.LS_I18N.init();
});
