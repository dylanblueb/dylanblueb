// Autodesk 相关规则（数据层，规则语法与内核版本强相关）
// 原样来自既有规则集，未做语义改动。
// 若你的客户端/内核要求模块导出或函数包装，改掉下面这行：
//   export default autodeskRules;
//   module.exports = autodeskRules;
//   return autodeskRules;   // 若要求函数式 provider

const autodeskRules = [
  "DOMAIN,genuine-software5.autodesk.com,REJECT",
  "DOMAIN,genuine-software4.autodesk.com,REJECT",
  "DOMAIN,genuine-software3.autodesk.com,REJECT",
  "DOMAIN,genuine-software2.autodesk.com,REJECT",
  "DOMAIN,genuine-software.autodesk.com,REJECT",
  "DOMAIN,api.genuine.autodesk.com,REJECT",
  "DOMAIN,cur.autodesk.com,REJECT",
  "DOMAIN,authn.autodesk.com,REJECT",
  "DOMAIN,swc.autodesk.com,REJECT",
  "DOMAIN,adppa.api.autodesk.com,REJECT",
  "DOMAIN,c.wa.autodesk.com,REJECT",
  "DOMAIN,wa.autodesk.com,REJECT",
  "DOMAIN,smetrics.autodesk.com,REJECT",
  "DOMAIN,native.auth.autodesk.com,REJECT",
  "DOMAIN-SUFFIX,auth.autodesk.com,REJECT",
  "DOMAIN,ipm-aem.autodesk.com,REJECT",
  "DOMAIN,access.clic.autodesk.com,REJECT",
  "DOMAIN,clm.clic.autodesk.com,REJECT",
  "DOMAIN-SUFFIX,clic.autodesk.com,REJECT",
  "DOMAIN,api.pserver.sou.autodesk.com,REJECT",
  "DOMAIN-SUFFIX,skyscraper.autodesk.com,REJECT",
  "DOMAIN,registeronce.autodesk.com,REJECT",
  "DOMAIN,vlh.autodesk.com,REJECT",
  "DOMAIN,api.csl.autodesk.com,REJECT",
  "DOMAIN,cfp-mfe-prd.autodesk.com,REJECT",
  "DOMAIN,reporting-api.eccr.autodesk.com,REJECT",
  "DOMAIN-SUFFIX,eccr.autodesk.com,REJECT",
  "DOMAIN,ui.revitweb.autodesk.com,REJECT",
  "DOMAIN,errorreport.autodesk.com,REJECT",
  "DOMAIN,up1.autodesk.com,REJECT",
  "DOMAIN,stg-manage.autodesk.com,REJECT",
  "DOMAIN,reporting-api.eccr-stg.autodesk.com,REJECT",
  "DOMAIN,prd.autocad.com,REJECT",
  "DOMAIN,www.installed-components.autodesk,REJECT",
  "DOMAIN,installed-components.autodesk,REJECT",
  "DOMAIN,autodesk.pubnubapi.com,REJECT",
  "DOMAIN-SUFFIX,autocadws.com,REJECT",
  "DOMAIN-SUFFIX,autodesk360.com,REJECT",
  "DOMAIN,autodesk.demdex.net,REJECT",
  "DOMAIN,autodesk.tt.omtrdc.net,REJECT",
  "DOMAIN,autodesk-prod.okta.com,REJECT",
  "DOMAIN,js-agent.newrelic.com,REJECT",
  "DOMAIN,cm.eversttech.net,REJECT",
  "DOMAIN,app.autodeskforma.com,REJECT",
  "DOMAIN-SUFFIX,autodeskforma.com,REJECT",
  "DOMAIN-KEYWORD,genuine,REJECT",
  "DOMAIN-SUFFIX,windhub.cc,DIRECT",
  "DOMAIN-KEYWORD,clic,REJECT"
];

// 形态按客户端文档调整；名字 main 只在它按名取用时才需要。
const main = (config) => {
  // 若宿主是"修 config 对象再返回"的覆写脚本：
  if (config && Array.isArray(config.rules)) {
    config.rules = config.rules.concat(autodeskRules);
  }
  return config;
};

