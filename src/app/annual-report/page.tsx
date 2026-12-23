import { Suspense } from 'react';
import { GenerateMetadata } from '../meta';
import { AnnualReportLandingClient } from './AnnualReportLandingClient';

/**
 * 生成年度报告引导页元数据
 */
export const generateMetadata = () => {
  return GenerateMetadata('/annual-report');
};

/**
 * 年度报告轻量引导页（兼容静态导出与 ?year= 查询参数）
 */
export default function AnnualReportPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-[#EEF1FA] dark:bg-black" />}
    >
      <AnnualReportLandingClient />
    </Suspense>
  );
}
