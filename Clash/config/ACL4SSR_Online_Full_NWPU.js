// Clash Mi 核心覆写 (JS) · 配合原始 Clash 订阅使用，关闭内置 DNS 覆写。
// ACL4SSR_Online_Full_NWPU.ini + GeneralClashConfig_NWPU.yml
function main(config) {
  const original = config.dns || {};
  const dns = {
    "enable": true,
    "ipv6": false,
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/16",
    "fake-ip-filter": [
      "*.lan",
      "*.local"
    ],
    "default-nameserver": [
      "https://223.5.5.5/dns-query"
    ],
    "proxy-server-nameserver": [
      "https://doh.360.cn/dns-query#DIRECT"
    ],
    "nameserver": [
      "https://dns.google/dns-query#🚀 节点选择"
    ],
    "nameserver-policy": {
      "geosite:cn": [
        "https://doh.360.cn/dns-query#DIRECT"
      ]
    },
    "direct-nameserver": [
      "https://doh.360.cn/dns-query#DIRECT"
    ],
    "direct-nameserver-follow-policy": true
  };
  // 保留原始节点域名和顶层 hosts，机场专用策略优先。
  if ((original["default-nameserver"] || []).length)
    dns["default-nameserver"] = original["default-nameserver"];
  const policy = original["nameserver-policy"] || {};
  dns["nameserver-policy"] = Object.assign({}, dns["nameserver-policy"], policy);
  dns["proxy-server-nameserver-policy"] = Object.assign({}, policy,
    original["proxy-server-nameserver-policy"] || {});
  config.dns = Object.assign({}, original, dns);
  config.mode = "rule";
  config["proxy-groups"] = [
    {
      "name": "🚀 节点选择",
      "type": "select",
      "proxies": [
        "♻️ 自动选择",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇲 美国节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换",
        "DIRECT"
      ]
    },
    {
      "name": "🚀 手动切换",
      "type": "select",
      "include-all": true,
      "filter": ".*",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "♻️ 自动选择",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 300,
      "tolerance": 50,
      "include-all": true,
      "filter": ".*",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "📲 电报消息",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "♻️ 自动选择",
        "🇸🇬 狮城节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇯🇵 日本节点",
        "🇺🇲 美国节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换",
        "DIRECT"
      ]
    },
    {
      "name": "💬 Ai平台",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "♻️ 自动选择",
        "🇸🇬 狮城节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇯🇵 日本节点",
        "🇺🇲 美国节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换",
        "DIRECT"
      ]
    },
    {
      "name": "📹 油管视频",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "♻️ 自动选择",
        "🇸🇬 狮城节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇯🇵 日本节点",
        "🇺🇲 美国节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换",
        "DIRECT"
      ]
    },
    {
      "name": "🎥 奈飞视频",
      "type": "select",
      "proxies": [
        "🎥 奈飞节点",
        "🚀 节点选择",
        "♻️ 自动选择",
        "🇸🇬 狮城节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇯🇵 日本节点",
        "🇺🇲 美国节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换",
        "DIRECT"
      ]
    },
    {
      "name": "📺 巴哈姆特",
      "type": "select",
      "proxies": [
        "🇨🇳 台湾节点",
        "🚀 节点选择",
        "🚀 手动切换",
        "DIRECT"
      ]
    },
    {
      "name": "📺 哔哩哔哩",
      "type": "select",
      "proxies": [
        "🎯 全球直连",
        "🇨🇳 台湾节点",
        "🇭🇰 香港节点"
      ]
    },
    {
      "name": "🌍 国外媒体",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "♻️ 自动选择",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇲 美国节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换",
        "DIRECT"
      ]
    },
    {
      "name": "🌏 国内媒体",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "📢 谷歌FCM",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "🇺🇲 美国节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "Ⓜ️ 微软Bing",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "🇺🇲 美国节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "Ⓜ️ 微软云盘",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "🇺🇲 美国节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "Ⓜ️ 微软服务",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "🇺🇲 美国节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "🍎 苹果服务",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "🇺🇲 美国节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "🎮 游戏平台",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "🇺🇲 美国节点",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "🎶 网易音乐",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "♻️ 自动选择"
      ],
      "include-all": true,
      "filter": "(网易|音乐|解锁|Music|NetEase)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "🎯 全球直连",
      "type": "select",
      "proxies": [
        "DIRECT",
        "🚀 节点选择",
        "♻️ 自动选择"
      ]
    },
    {
      "name": "🛑 广告拦截",
      "type": "select",
      "proxies": [
        "REJECT",
        "DIRECT"
      ]
    },
    {
      "name": "🍃 应用净化",
      "type": "select",
      "proxies": [
        "REJECT",
        "DIRECT"
      ]
    },
    {
      "name": "🐟 漏网之鱼",
      "type": "select",
      "proxies": [
        "🚀 节点选择",
        "♻️ 自动选择",
        "DIRECT",
        "🇭🇰 香港节点",
        "🇨🇳 台湾节点",
        "🇸🇬 狮城节点",
        "🇯🇵 日本节点",
        "🇺🇲 美国节点",
        "🇰🇷 韩国节点",
        "🚀 手动切换"
      ]
    },
    {
      "name": "🇭🇰 香港节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 300,
      "tolerance": 50,
      "include-all": true,
      "filter": "(港|HK|hk|Hong Kong|HongKong|hongkong)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "🇯🇵 日本节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 300,
      "tolerance": 50,
      "include-all": true,
      "filter": "(日本|川日|东京|大阪|泉日|埼玉|沪日|深日|JP|Japan)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "🇺🇲 美国节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 300,
      "tolerance": 150,
      "include-all": true,
      "filter": "(美|波特兰|达拉斯|俄勒冈|凤凰城|费利蒙|硅谷|拉斯维加斯|洛杉矶|圣何塞|圣克拉拉|西雅图|芝加哥|US|United States)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "🇨🇳 台湾节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 300,
      "tolerance": 50,
      "include-all": true,
      "filter": "(台|新北|彰化|TW|Taiwan)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "🇸🇬 狮城节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 300,
      "tolerance": 50,
      "include-all": true,
      "filter": "(新加坡|坡|狮城|SG|Singapore)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "🇰🇷 韩国节点",
      "type": "url-test",
      "url": "http://www.gstatic.com/generate_204",
      "interval": 300,
      "tolerance": 50,
      "include-all": true,
      "filter": "(KR|Korea|KOR|首尔|韩|韓)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    },
    {
      "name": "🎥 奈飞节点",
      "type": "select",
      "include-all": true,
      "filter": "(NF|奈飞|解锁|Netflix|NETFLIX|Media)",
      "exclude-filter": "免费|x0\\.8|x0\\.01|剩余流量|套餐到期|0\\.1x|0\\.01x"
    }
  ];
  config["rule-providers"] = {
    "LocalAreaNetwork": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/LocalAreaNetwork.list",
      "path": "./nwpu/LocalAreaNetwork.list",
      "interval": 86400
    },
    "UnBan": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/UnBan.list",
      "path": "./nwpu/UnBan.list",
      "interval": 86400
    },
    "BanAD": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/BanAD.list",
      "path": "./nwpu/BanAD.list",
      "interval": 86400
    },
    "BanProgramAD": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/BanProgramAD.list",
      "path": "./nwpu/BanProgramAD.list",
      "interval": 86400
    },
    "GoogleFCM": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/GoogleFCM.list",
      "path": "./nwpu/GoogleFCM.list",
      "interval": 86400
    },
    "GoogleCN": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/GoogleCN.list",
      "path": "./nwpu/GoogleCN.list",
      "interval": 86400
    },
    "SteamCN": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/SteamCN.list",
      "path": "./nwpu/SteamCN.list",
      "interval": 86400
    },
    "Bing": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Bing.list",
      "path": "./nwpu/Bing.list",
      "interval": 86400
    },
    "OneDrive": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/OneDrive.list",
      "path": "./nwpu/OneDrive.list",
      "interval": 86400
    },
    "Microsoft": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Microsoft.list",
      "path": "./nwpu/Microsoft.list",
      "interval": 86400
    },
    "Apple": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Apple.list",
      "path": "./nwpu/Apple.list",
      "interval": 86400
    },
    "Telegram": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Telegram.list",
      "path": "./nwpu/Telegram.list",
      "interval": 86400
    },
    "AI": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/AI.list",
      "path": "./nwpu/AI.list",
      "interval": 86400
    },
    "OpenAi": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/OpenAi.list",
      "path": "./nwpu/OpenAi.list",
      "interval": 86400
    },
    "NetEaseMusic": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/NetEaseMusic.list",
      "path": "./nwpu/NetEaseMusic.list",
      "interval": 86400
    },
    "Epic": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Epic.list",
      "path": "./nwpu/Epic.list",
      "interval": 86400
    },
    "Origin": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Origin.list",
      "path": "./nwpu/Origin.list",
      "interval": 86400
    },
    "Sony": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Sony.list",
      "path": "./nwpu/Sony.list",
      "interval": 86400
    },
    "Steam": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Steam.list",
      "path": "./nwpu/Steam.list",
      "interval": 86400
    },
    "Nintendo": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Nintendo.list",
      "path": "./nwpu/Nintendo.list",
      "interval": 86400
    },
    "YouTube": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/YouTube.list",
      "path": "./nwpu/YouTube.list",
      "interval": 86400
    },
    "Netflix": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Netflix.list",
      "path": "./nwpu/Netflix.list",
      "interval": 86400
    },
    "Bahamut": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Bahamut.list",
      "path": "./nwpu/Bahamut.list",
      "interval": 86400
    },
    "BilibiliHMT": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/BilibiliHMT.list",
      "path": "./nwpu/BilibiliHMT.list",
      "interval": 86400
    },
    "Bilibili": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Bilibili.list",
      "path": "./nwpu/Bilibili.list",
      "interval": 86400
    },
    "ChinaMedia": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/ChinaMedia.list",
      "path": "./nwpu/ChinaMedia.list",
      "interval": 86400
    },
    "ProxyMedia": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/ProxyMedia.list",
      "path": "./nwpu/ProxyMedia.list",
      "interval": 86400
    },
    "ProxyGFWlist": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/ProxyGFWlist.list",
      "path": "./nwpu/ProxyGFWlist.list",
      "interval": 86400
    },
    "ChinaDomain": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/ChinaDomain.list",
      "path": "./nwpu/ChinaDomain.list",
      "interval": 86400
    },
    "ChinaCompanyIp": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/ChinaCompanyIp.list",
      "path": "./nwpu/ChinaCompanyIp.list",
      "interval": 86400
    },
    "Download": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Download.list",
      "path": "./nwpu/Download.list",
      "interval": 86400
    }
  };
  config.rules = [
    "RULE-SET,LocalAreaNetwork,🎯 全球直连",
    "RULE-SET,UnBan,🎯 全球直连",
    "RULE-SET,BanAD,🛑 广告拦截",
    "RULE-SET,BanProgramAD,🍃 应用净化",
    "RULE-SET,GoogleFCM,📢 谷歌FCM",
    "RULE-SET,GoogleCN,🎯 全球直连",
    "RULE-SET,SteamCN,🎯 全球直连",
    "RULE-SET,Bing,Ⓜ️ 微软Bing",
    "RULE-SET,OneDrive,Ⓜ️ 微软云盘",
    "RULE-SET,Microsoft,Ⓜ️ 微软服务",
    "RULE-SET,Apple,🍎 苹果服务",
    "RULE-SET,Telegram,📲 电报消息",
    "RULE-SET,AI,💬 Ai平台",
    "RULE-SET,OpenAi,💬 Ai平台",
    "RULE-SET,NetEaseMusic,🎶 网易音乐",
    "RULE-SET,Epic,🎮 游戏平台",
    "RULE-SET,Origin,🎮 游戏平台",
    "RULE-SET,Sony,🎮 游戏平台",
    "RULE-SET,Steam,🎮 游戏平台",
    "RULE-SET,Nintendo,🎮 游戏平台",
    "RULE-SET,YouTube,📹 油管视频",
    "RULE-SET,Netflix,🎥 奈飞视频",
    "RULE-SET,Bahamut,📺 巴哈姆特",
    "RULE-SET,BilibiliHMT,📺 哔哩哔哩",
    "RULE-SET,Bilibili,📺 哔哩哔哩",
    "RULE-SET,ChinaMedia,🌏 国内媒体",
    "RULE-SET,ProxyMedia,🌍 国外媒体",
    "RULE-SET,ProxyGFWlist,🚀 节点选择",
    "RULE-SET,ChinaDomain,🎯 全球直连",
    "RULE-SET,ChinaCompanyIp,🎯 全球直连",
    "RULE-SET,Download,🎯 全球直连",
    "GEOIP,CN,🎯 全球直连",
    "MATCH,🐟 漏网之鱼"
  ];
  return config;
}
