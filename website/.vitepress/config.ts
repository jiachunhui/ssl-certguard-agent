import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type HeadConfig } from 'vitepress'

// 线上站点地址。canonical、sitemap、Open Graph 都指向这一处。
const siteUrl = 'https://certguard.apps.grok.bot'

const topsslUrl = 'https://www.topssl.cn'
const topsslRegisterUrl = 'https://www.topssl.cn/login#register'
const topsslBuyUrl = 'https://www.topssl.cn/ssl'
const topsslDocsUrl = 'https://www.topssl.cn/docs'

const seoDescription =
  'CertGuard Agent 是 TOPSSL.CN（topssl.cn）的 Agent 功能，开源免费，在服务器上自动完成 Nginx、Apache、IIS 的证书部署与续签，私钥不出服务器。'

const sectionNames: Record<string, string> = {
  guide: '指南',
  install: '安装',
  ops: '操作',
  tutorial: '教程',
  dev: '开发',
}

function routeOf(relativePath: string): string {
  if (!relativePath || relativePath === 'index.md') return '/'
  const withoutExt = relativePath.replace(/\.md$/, '')
  if (withoutExt.endsWith('/index')) return `/${withoutExt.slice(0, -'index'.length)}`
  return `/${withoutExt}`
}

function pageUrl(relativePath: string): string {
  const route = routeOf(relativePath)
  return route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`
}

function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/[`*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function loadFaq(): { question: string; answer: string }[] {
  const faqPath = join(dirname(fileURLToPath(import.meta.url)), '../faq.md')
  const raw = readFileSync(faqPath, 'utf8').replace(/^---[\s\S]*?---\s*/, '')
  const body = raw
    .split('\n')
    .map((line) => (line.startsWith(' ') ? line.slice(1) : line))
    .join('\n')
  const matches = [...body.matchAll(/^### Q[:：]\s*(.+)$/gm)]
  const seen = new Set<string>()
  const items: { question: string; answer: string }[] = []

  for (let i = 0; i < matches.length; i++) {
    const question = matches[i][1].trim()
    if (seen.has(question)) continue
    seen.add(question)
    const start = (matches[i].index ?? 0) + matches[i][0].length
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? body.length) : body.length
    const chunk = body.slice(start, end).split(/\n## /)[0]
    const answer = plainText(chunk).slice(0, 360)
    if (answer) items.push({ question, answer })
  }
  return items
}

function breadcrumb(relativePath: string, title: string) {
  const route = routeOf(relativePath)
  const crumbs: { name: string; item: string }[] = [{ name: '首页', item: `${siteUrl}/` }]
  const section = route.split('/').filter(Boolean)[0]
  if (section && sectionNames[section] && route !== `/${section}/`) {
    crumbs.push({ name: sectionNames[section], item: `${siteUrl}/${section}/` })
  }
  if (route !== '/') crumbs.push({ name: title, item: pageUrl(relativePath) })
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  }
}

const quickstartHowTo = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '安装并启动 CertGuard Agent',
  description: '在控制台「安装新 Agent」复制带一次性令牌的命令，到 Linux 或 Windows 服务器执行，并确认服务已运行。',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: '生成安装命令',
      text: '登录 TOPSSL.CN 控制台，打开服务器部署，点击安装新 Agent。命令里的令牌一次性有效，过期后重新生成，不要复用。',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: '在服务器执行',
      text: '把控制台给出的 Linux 或 Windows 命令原样复制到服务器执行。Linux 使用 https://www.topssl.cn/agent/install.sh，Windows 使用 https://www.topssl.cn/agent/install.ps1。',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: '验证运行状态',
      text: 'Linux 执行 systemctl status topssl-certguard-agent，Windows 执行 Get-Service TopSSLCertGuardAgent，确认服务处于运行中。',
    },
  ],
}

function jsonLd(data: unknown): HeadConfig {
  return ['script', { type: 'application/ld+json' }, JSON.stringify(data)]
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'CertGuard Agent',
  titleTemplate: ':title - TOPSSL 的 Agent',
  description: seoDescription,

  head: [
    ['meta', { name: 'author', content: 'TOPSSL.CN' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo.svg' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'CertGuard Agent（TOPSSL 的 Agent）' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'CertGuard Agent',
        alternateName: 'TOPSSL Agent',
        description: seoDescription,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Linux, Windows',
        license: 'https://www.apache.org/licenses/LICENSE-2.0',
        url: siteUrl,
        inLanguage: 'zh-CN',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
        brand: { '@type': 'Brand', name: 'TOPSSL.CN' },
        isPartOf: { '@type': 'WebSite', name: 'TOPSSL.CN', url: topsslUrl },
        publisher: { '@type': 'Organization', name: 'TOPSSL.CN', url: topsslUrl },
      }),
    ],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'CertGuard Agent',
        alternateName: 'TOPSSL 的 Agent',
        url: siteUrl,
        inLanguage: 'zh-CN',
        description: seoDescription,
        publisher: { '@type': 'Organization', name: 'TOPSSL.CN', url: topsslUrl },
      }),
    ],
  ],

  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || !pageData.relativePath) return
    const url = pageUrl(pageData.relativePath)
    const pageTitle = title || 'CertGuard Agent'
    const pageDescription = description || seoDescription
    const image = `${siteUrl}/og-cover.png`
    const heads: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ['meta', { name: 'twitter:image', content: image }],
      jsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: pageTitle,
        description: pageDescription,
        url,
        inLanguage: 'zh-CN',
        isPartOf: { '@type': 'WebSite', name: 'CertGuard Agent', url: `${siteUrl}/` },
      }),
      jsonLd(breadcrumb(pageData.relativePath, pageData.title || pageTitle)),
    ]

    if (pageData.relativePath === 'faq.md') {
      heads.push(
        jsonLd({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          url,
          mainEntity: loadFaq().map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }),
      )
    }

    if (pageData.relativePath === 'quickstart.md') heads.push(jsonLd(quickstartHowTo))
    return heads
  },

  sitemap: {
    hostname: siteUrl,
  },

  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md'],

  markdown: {
    lineNumbers: false,
    image: { lazyLoading: true },
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'CertGuard Agent<span class="topssl-mark">TOPSSL 的 Agent</span>',

    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/', activeMatch: '/guide/' },
      {
        text: '文档',
        activeMatch: '^/(quickstart|install|ops|tutorial|faq)',
        items: [
          { text: '快速入门', link: '/quickstart' },
          { text: '安装', link: '/install/' },
          { text: '操作', link: '/ops/' },
          { text: '教程', link: '/tutorial/' },
          { text: '常见问题', link: '/faq' },
        ],
      },
      { text: '开发', link: '/dev/', activeMatch: '/dev/' },
      { text: '支持', link: '/support' },
      {
        text: 'TOPSSL',
        items: [
          { text: '注册', link: topsslRegisterUrl },
          { text: '购买证书', link: topsslBuyUrl },
          { text: '帮助文档', link: topsslDocsUrl },
        ],
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '开始了解',
          items: [
            { text: '项目概述', link: '/guide/' },
            { text: '为什么开源', link: '/guide/why-open-source' },
            { text: '安全架构', link: '/guide/security' },
          ],
        },
      ],
      '/install/': [
        {
          text: '安装指南',
          items: [
            { text: '安装概览', link: '/install/' },
            { text: '系统要求', link: '/install/requirements' },
            { text: 'Linux 安装', link: '/install/linux' },
            { text: 'Windows 安装', link: '/install/windows' },
            { text: '服务管理', link: '/install/service' },
          ],
        },
      ],
      '/ops/': [
        {
          text: '操作指南',
          items: [
            { text: '操作概览', link: '/ops/' },
            { text: '命令行参考', link: '/ops/cli' },
            { text: '配置文件说明', link: '/ops/config' },
            { text: '日志管理', link: '/ops/logs' },
            { text: '更新与卸载', link: '/ops/update-uninstall' },
          ],
        },
      ],
      '/tutorial/': [
        {
          text: '实践教程',
          items: [
            { text: '教程概览', link: '/tutorial/' },
            { text: 'Nginx 证书部署', link: '/tutorial/nginx' },
            { text: 'Apache 证书部署', link: '/tutorial/apache' },
            { text: 'IIS 证书部署', link: '/tutorial/iis' },
            { text: '多域名部署', link: '/tutorial/multi-domain' },
          ],
        },
      ],
      '/dev/': [
        {
          text: '开发指南',
          items: [
            { text: '开发概览', link: '/dev/' },
            { text: '构建发布', link: '/dev/build' },
            { text: '贡献指南', link: '/dev/contribute' },
          ],
        },
      ],
    },

    footer: {
      message:
        'CertGuard Agent 是 <a href="https://www.topssl.cn">TOPSSL.CN</a> 的 Agent · 私钥不出服务器 · Apache License 2.0',
      copyright:
        '<a href="https://www.topssl.cn/login#register">注册</a> · <a href="https://www.topssl.cn/ssl">购买证书</a> · <a href="https://www.topssl.cn/docs">帮助文档</a> · 即将使用 certguard.topssl.cn · <a href="https://github.com/jiachunhui/ssl-certguard-agent">GitHub</a>',
    },

    editLink: {
      pattern: 'https://github.com/jiachunhui/ssl-certguard-agent/edit/main/website/:path',
      text: '在 GitHub 上编辑此页',
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' },
    },
    docFooter: { prev: '上一页', next: '下一页' },
    outline: { level: [2, 3], label: '本页目录' },
    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    externalLinkIcon: true,

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/jiachunhui/ssl-certguard-agent' }],
  },
})
