'use client';

import { appInfo } from '@/config/ConfigData';
import {
  BarChart3,
  CalendarDays,
  FileImage,
  Info,
  ShoppingBag,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

/** 迷你热力图示意数据（72 格，0~4 级强度，纯展示零请求） */
const HEATMAP_PATTERN = [
  0, 1, 2, 0, 3, 1, 0, 2, 4, 2, 1, 0, 3, 2, 1, 0, 2, 1,
  1, 3, 0, 2, 4, 2, 1, 0, 3, 1, 2, 4, 2, 0, 3, 1, 0, 2,
  2, 0, 3, 1, 2, 0, 4, 2, 1, 3, 0, 2, 4, 3, 1, 2, 0, 3,
  0, 2, 4, 1, 0, 3, 2, 1, 4, 0, 2, 3, 1, 2, 4, 0, 1, 2,
] as const;

/** 热力图强度对应浅/深色背景类 */
const HEATMAP_LEVEL_CLASSES: Record<number, string> = {
  0: 'bg-[#EBEEF6] dark:bg-[#202430]',
  1: 'bg-[#C8D4FF] dark:bg-[#24306B]',
  2: 'bg-[#8CA4FF] dark:bg-[#3547A8]',
  3: 'bg-[#4E6BFF] dark:bg-[#4E63E6]',
  4: 'bg-[#1F3BFF] dark:bg-[#7A8BFF]',
};

/** 迷你月度柱状图示意高度与峰值标记 */
const MINI_BARS = [
  { height: '45%', peak: false },
  { height: '62%', peak: false },
  { height: '100%', peak: true },
  { height: '70%', peak: false },
  { height: '82%', peak: false },
  { height: '56%', peak: false },
] as const;

/** 页面展示的 3 个年度报告核心亮点 */
const HIGHLIGHTS = [
  {
    icon: CalendarDays,
    title: '双半年热力图',
    subtitle: '每一天坚持清晰可见',
  },
  {
    icon: BarChart3,
    title: '多维训练洞察',
    subtitle: '肌群、器械、时段与动作分布',
  },
  {
    icon: FileImage,
    title: '专属长图海报',
    subtitle: '自由开关模块，一键分享回忆',
  },
] as const;

/**
 * 计算默认展示年份（与客户端规则一致：第一季度默认展示去年）
 */
function getDefaultReportYear(): number {
  const now = new Date();
  return now.getMonth() < 3 ? now.getFullYear() - 1 : now.getFullYear();
}

/**
 * 解析查询参数中的年份，仅接受 2020~2100 范围内的 4 位整数
 */
function resolveReportYear(rawYear: string | null): number {
  if (!rawYear || !/^\d{4}$/.test(rawYear)) {
    return getDefaultReportYear();
  }
  const parsed = Number(rawYear);
  if (!Number.isInteger(parsed) || parsed < 2020 || parsed > 2100) {
    return getDefaultReportYear();
  }
  return parsed;
}

/**
 * 年度报告轻量引导页客户端组件（方案 A：年度海报风）
 */
export function AnnualReportLandingClient() {
  const searchParams = useSearchParams();
  const displayYear = resolveReportYear(searchParams.get('year'));
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    if (/MicroMessenger|QQ\//i.test(ua)) {
      setIsInAppBrowser(true);
    }
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#EEF1FA] text-[#0A0F2C] transition-colors dark:bg-black dark:text-[#F2F4F8]">
      {/* 右上角柔和蓝光晕 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(31,59,255,0.14),transparent_70%)] dark:bg-[radial-gradient(circle,rgba(91,107,255,0.24),transparent_70%)]"
      />

      {/* 微信 / QQ 内打开提示条 */}
      {isInAppBrowser && (
        <div className="relative z-20 mx-auto max-w-[780px] px-4 pt-3">
          <div className="flex items-center justify-between gap-3 rounded-[14px] bg-[#0A0F2C]/90 px-3.5 py-2.5 text-xs leading-relaxed text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] dark:bg-[#181C26]/95">
            <span>
              微信内可能无法直接拉起华为应用市场，请点击右上角{' '}
              <strong className="text-[#FFD166]">「···」</strong> 选择{' '}
              <strong className="text-[#FFD166]">「在浏览器打开」</strong>
            </span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm"
            >
              ↗
            </span>
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[820px] flex-col justify-between px-4 py-5 md:items-center md:justify-center md:px-6 md:py-10">
        {/* 年度海报风格主卡片 */}
        <article className="flex w-full flex-col gap-5 rounded-[26px] border border-[#E2E7F3] bg-white px-5 pt-6 pb-[22px] shadow-[0_18px_42px_rgba(10,15,44,0.08)] md:gap-6 md:rounded-[30px] md:px-10 md:pt-9 md:pb-8 dark:border-white/10 dark:bg-[#14161D] dark:shadow-[0_18px_42px_rgba(0,0,0,0.45)]">
          {/* 品牌头栏 */}
          <header className="flex w-full items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-[#0A0F2C] shadow-[0_6px_16px_rgba(10,15,44,0.16)] dark:bg-[#1E2433]">
                <Image
                  src={appInfo.appLogo}
                  alt={`${appInfo.appName} Logo`}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-[15px] font-bold text-[#0A0F2C] dark:text-[#F2F4F8]">
                  {appInfo.appName}
                </span>
                <span className="text-[11px] font-medium tracking-[0.02em] text-[#7C849A] dark:text-[#7E869B]">
                  {appInfo.appNameEn} · 力量训练记录
                </span>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1F3BFF]/20 bg-[#1F3BFF]/[0.09] px-[11px] py-[5px] text-[11px] font-bold whitespace-nowrap text-[#1F3BFF] dark:border-[#5B6BFF]/30 dark:bg-[#5B6BFF]/[0.16] dark:text-[#5B6BFF]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#1F3BFF] dark:bg-[#5B6BFF]"
              />
              {displayYear} 年度训练报告
            </span>
          </header>

          {/* 主体文案与迷你示意卡片 */}
          <section className="grid w-full grid-cols-1 gap-[18px] md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-7">
            <div className="flex flex-col gap-3">
              <h1 className="text-[27px] leading-[1.22] font-extrabold tracking-[-0.025em] text-[#0A0F2C] md:text-[36px] dark:text-[#F2F4F8]">
                查看你的{' '}
                <span className="text-[#1F3BFF] dark:text-[#5B6BFF]">
                  {displayYear}
                </span>
                <br />
                年度训练总览
              </h1>
              <p className="text-[14px] leading-[1.65] text-[#4A5268] dark:text-[#B4BAC9]">
                打开「{appInfo.appName} {appInfo.appNameEn}
                」查看完整年度训练统计——全年打卡热力图、月度容量趋势、肌群与器械分布，一键生成专属年度海报。
              </p>
            </div>

            {/* 轻量纯 CSS 热力图与柱状图示意 */}
            <div
              aria-hidden="true"
              className="flex flex-col gap-2.5 rounded-[18px] border border-[#E2E7F3] bg-[#F6F8FE] p-3.5 dark:border-white/10 dark:bg-[#1C1F29]"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#7C849A] dark:text-[#7E869B]">
                <span>训练热力图示意</span>
                <span>{displayYear}</span>
              </div>

              <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-[3px]">
                {HEATMAP_PATTERN.map((level, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-[2.5px] ${HEATMAP_LEVEL_CLASSES[level]}`}
                  />
                ))}
              </div>

              <div className="grid h-9 grid-cols-6 items-end gap-1.5 border-t border-dashed border-[#E2E7F3] pt-1.5 dark:border-white/10">
                {MINI_BARS.map((bar, index) => (
                  <div
                    key={index}
                    style={{ height: bar.height }}
                    className={`rounded-t-[4px] rounded-b-[2px] ${
                      bar.peak
                        ? 'bg-[#1F3BFF] dark:bg-[#5B6BFF]'
                        : 'bg-[#C8D4FF] dark:bg-[#24306B]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 3 个核心亮点 */}
          <section className="grid w-full grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-2xl border border-[#E2E7F3] bg-[#F6F8FE] px-[13px] py-3 text-left md:flex-col md:gap-2 md:p-3.5 dark:border-white/10 dark:bg-[#1C1F29]"
              >
                <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#1F3BFF]/[0.09] text-[#1F3BFF] dark:bg-[#5B6BFF]/[0.16] dark:text-[#5B6BFF]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="text-[13.5px] font-bold text-[#0A0F2C] dark:text-[#F2F4F8]">
                    {title}
                  </div>
                  <div className="text-xs leading-[1.4] text-[#7C849A] dark:text-[#7E869B]">
                    {subtitle}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* CTA 按钮与延迟链接提示 */}
          <section className="flex w-full flex-col gap-2.5 pt-0.5">
            <div className="flex w-full flex-col gap-2.5 md:flex-row md:items-center">
              <a
                href={appInfo.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'linear-gradient(45deg, #fc2c4e, #fc5668)',
                }}
                className="inline-flex h-[50px] items-center justify-center gap-2 rounded-2xl px-[26px] text-[15px] font-bold text-[#FEF0F0] shadow-[0_10px_24px_rgba(252,44,78,0.28)] transition-transform hover:-translate-y-0.5 dark:shadow-[0_10px_26px_rgba(252,44,78,0.35)]"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={2.2} />
                <span>前往华为应用市场下载</span>
              </a>

              <Link
                href="/"
                className="inline-flex h-[46px] items-center justify-center gap-1.5 rounded-2xl border border-[#E2E7F3] bg-white px-5 text-sm font-semibold text-[#0A0F2C] transition-colors hover:bg-[#F6F8FE] dark:border-white/10 dark:bg-[#14161D] dark:text-[#F2F4F8] dark:hover:bg-[#1C1F29]"
              >
                <span>了解{appInfo.appName} {appInfo.appNameEn} 官网 →</span>
              </Link>
            </div>

            <p className="flex items-center justify-center gap-1.5 text-center text-[11.5px] leading-[1.45] text-[#7C849A] md:justify-start md:text-left dark:text-[#7E869B]">
              <Info className="h-[13px] w-[13px] shrink-0" strokeWidth={2} />
              <span>HarmonyOS 用户安装后首次打开，将自动直达你的年度报告</span>
            </p>
          </section>
        </article>

        {/* 页脚 */}
        <footer className="mt-[18px] flex flex-col gap-1.5 text-center text-[11.5px] text-[#7C849A] dark:text-[#7E869B]">
          <div>
            {appInfo.appName} {appInfo.appNameEn} · 完全免费的力量训练记录 App
          </div>
          <div className="flex items-center justify-center gap-2.5">
            <Link
              href="/privacy"
              className="hover:text-[#0A0F2C] hover:underline dark:hover:text-[#F2F4F8]"
            >
              隐私政策
            </Link>
            <span>·</span>
            <Link
              href="/"
              className="hover:text-[#0A0F2C] hover:underline dark:hover:text-[#F2F4F8]"
            >
              官网首页
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
