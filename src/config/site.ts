/** Site config */
export const site = {
  name: 'ChatGPT * OpenPlus',
  domain: 'chatgptopenplus.com',
  tagline: 'ChatGPT 订阅代充服务',
  description:
    '面向个人与团队的 ChatGPT 订阅代充通道。选择方案后跳转支付，由专业客服完成开通。',

  checkout: {
    plus: {
      label: 'ChatGPT Plus',
      subtitle: '标准订阅 · 质保 30 天',
      priceLabel: '¥140',
      url: 'https://store.chongplus.plus/products/Codex-ChatGPT',
    },
    pro5x: {
      label: 'ChatGPT Pro 100 美元',
      subtitle: '更高额度 · 质保 30 天',
      priceLabel: '¥700',
      url: 'https://store.chongplus.plus/products/Codex-ChatGPT',
    },
    pro20x: {
      label: 'ChatGPT Pro 200 美元',
      subtitle: '旗舰额度 · 质保 30 天',
      priceLabel: '¥1400',
      url: 'https://store.chongplus.plus/products/Codex-ChatGPT',
    },
    pro500: {
      label: 'ChatGPT Pro 500 美元',
      subtitle: '大额充值 · 质保 30 天',
      priceLabel: '¥3500',
      url: 'https://store.chongplus.plus/products/Codex-ChatGPT',
    },
  },

  claude: {
    pro: {
      label: 'Claude Pro',
      url: 'https://store.chongplus.plus/products/Codex-ChatGPT',
    },
    fiveX: {
      label: 'Claude 5X',
      url: 'https://store.chongplus.plus/products/Codex-ChatGPT',
    },
    kyc: {
      label: 'Claude KYC',
      url: 'https://store.chongplus.plus/products/Codex-ChatGPT',
    },
  },

  support: {
    email: 'support@chatgptopenplus.com',
    qq: '1406213199',
    hours: '工作日与周末均受理 · 通常 24 小时内回复',
  },

  agents: {
    contact: 'support@chatgptopenplus.com',
  },
} as const

export type CheckoutKey = keyof typeof site.checkout
