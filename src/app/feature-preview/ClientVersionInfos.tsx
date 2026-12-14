"use client"

import {
  NativeDialog,
  NativeDialogContent,
  NativeDialogDescription,
  NativeDialogHeader,
  NativeDialogTitle,
} from '@/components/uitripled/native-dialog-shadcnui';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { VersionRecords } from './constants';

/**
 * 单条版本功能详情数据类型
 */
type VersionFeatureDetail =
  typeof VersionRecords[keyof typeof VersionRecords][number]['details'][number];

/**
 * 图片详情预览弹窗状态
 */
interface ImagePreviewState {
  /** 功能详情标题 */
  title: string;
  /** 功能详情富文本描述 */
  description: string;
  /** 当前详情卡片下的全部图片路径 */
  images: string[];
  /** 当前展示的图片下标 */
  currentIndex: number;
}

/**
 * 渲染单列版本功能详情卡片；无配图时隐藏图片容器以支持纯文本展示，点击图片触发详情弹窗预览
 */
const detailColumns = (
  details: VersionFeatureDetail[],
  onPreviewImage: (detail: VersionFeatureDetail, imageIndex: number) => void,
) => {
  return details.map((detail, detailIndex) => (
    <div
      key={detailIndex}
      className="p-3 bg-black/5 hover:bg-black/10  dark:bg-white/5 rounded-lg dark:hover:bg-white/10 transition-all duration-300 cursor-pointer group animate-scale-in"
      style={{ animationDelay: `${detailIndex * 0.1}s`, opacity: 0 }}
    >
      {detail.image.length > 0 && (
        <div className="overflow-hidden rounded mb-3 grid grid-cols-2 gap-2">
          {
            detail.image.map((img, imgIndex) => (
              <button
                key={`${img}-${imgIndex}`}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onPreviewImage(detail, imgIndex);
                }}
                aria-label={`预览${detail.title || '功能'}图片 ${imgIndex + 1}`}
                className="overflow-hidden rounded cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <Image
                  src={img}
                  alt={detail.title}
                  width={1260}
                  height={2720}
                  className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                />
              </button>
            ))
          }
        </div>
      )}

      <div>
        <h4 className="font-semibold text-sm mb-1 transition-colors">
          {detail.title}
        </h4>
        <p className="text-sm opacity-80" dangerouslySetInnerHTML={{
          __html: detail.description
        }}></p>
      </div>
    </div>
  ))
}

/**
 * 版本新功能
 * 
 * @returns 
 */
export const VersionFeatures = ({ version }: { version: keyof typeof VersionRecords }) => {
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);
  /** 当前打开的图片详情预览弹窗数据，为 null 时弹窗关闭 */
  const [previewState, setPreviewState] = useState<ImagePreviewState | null>(null);

  /**
   * 打开指定功能详情卡片的图片预览弹窗
   */
  const handlePreviewImage = (detail: VersionFeatureDetail, imageIndex: number) => {
    setPreviewState({
      title: detail.title,
      description: detail.description,
      images: detail.image,
      currentIndex: imageIndex,
    });
  };

  /**
   * 在多图预览中切换上一张或下一张图片（首尾循环）
   */
  const handleStepImage = useCallback((delta: number) => {
    setPreviewState((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      const nextIndex = (prev.currentIndex + delta + prev.images.length) % prev.images.length;
      return { ...prev, currentIndex: nextIndex };
    });
  }, []);

  /**
   * 弹窗打开且存在多张图片时，支持键盘左右方向键切换预览图
   */
  useEffect(() => {
    if (!previewState || previewState.images.length <= 1) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        handleStepImage(-1);
      } else if (event.key === 'ArrowRight') {
        handleStepImage(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewState, handleStepImage]);

  return (
    <div className="">
      <style>{` 
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.5s ease-out forwards;
        }
        .animate-slide-down {
          animation: slideDown 0.3s ease-out forwards;
        }
        .animate-scale-in {
          animation: scaleIn 0.4s ease-out forwards;
        }
      `}</style>
      {VersionRecords[version] ? <div className="">
        {/* 功能列表 - 手风琴式 */}
        <div className="space-y-3">
          {VersionRecords[version].map((feature, index) => (
            <div
              key={index}
              className="card backdrop-blur-lg rounded-xl overflow-hidden"
            >
              {/* 功能标题行 */}
              <div
                onClick={() => setExpandedFeature(expandedFeature === index ? null : index)}
                className="flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-all duration-300"
              >
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg bg-gradient-to-r ${feature.color} transition-transform duration-300 hover:scale-110 hover:rotate-3`}>
                      <div className="w-6 h-6 flex items-center justify-center text-white/80">
                        {feature.icon}
                      </div>
                    </div>
                    <span className="font-bold text-base">{feature.title}</span>

                    <div className='flex justify-end flex-1'>
                      {expandedFeature === index ? (
                        <ChevronUp className="w-5 h-5 opacity-60 transition-transform duration-300" />
                      ) : (
                        <ChevronDown className="w-5 h-5 opacity-60 transition-transform duration-300" />
                      )}
                    </div>
                  </div>
                  <p className="text-sm opacity-60">{feature.description}</p>
                </div>
              </div>

              {/* 展开的详细内容 */}
              {expandedFeature === index && (
                <div className="pb-4 grid md:grid-cols-2 gap-3 animate-slide-down grid-cols-1 max-h-[600px] overflow-y-auto">
                  <div className='flex flex-col gap-3 md:hidden'>
                    {
                      detailColumns(feature.details, handlePreviewImage)
                    }
                  </div>
                  <div className='hidden flex-col gap-3 md:flex'>
                    {
                      detailColumns(feature.details.filter((item, index) => index % 2 == 0), handlePreviewImage)
                    }
                  </div>
                  <div className='hidden flex-col gap-3 md:flex'>
                    {
                      detailColumns(feature.details.filter((item, index) => index % 2 != 0), handlePreviewImage)
                    }
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
        : <div className="">
          <p className="text-sm opacity-60">暂无该版本新功能</p>
        </div>
      }

      {/* 图片详情预览弹窗 */}
      <NativeDialog
        open={!!previewState}
        onOpenChange={(open) => {
          if (!open) setPreviewState(null);
        }}
      >
        <NativeDialogContent className="w-[calc(100vw-2rem)] max-w-md sm:max-w-lg max-h-[90vh] flex flex-col gap-3 p-4 sm:p-5 rounded-2xl">
          <NativeDialogHeader className="pr-8 text-left">
            <NativeDialogTitle className="flex items-center gap-2 text-base">
              <span>{previewState?.title || '图片预览'}</span>
              {previewState && previewState.images.length > 1 && (
                <span className="text-xs font-normal opacity-60">
                  {previewState.currentIndex + 1} / {previewState.images.length}
                </span>
              )}
            </NativeDialogTitle>
            {previewState?.description ? (
              <NativeDialogDescription asChild>
                <div
                  className="text-xs sm:text-sm opacity-80 leading-relaxed max-h-24 overflow-y-auto"
                  dangerouslySetInnerHTML={{ __html: previewState.description }}
                />
              </NativeDialogDescription>
            ) : (
              <NativeDialogDescription className="sr-only">
                功能截图详情预览
              </NativeDialogDescription>
            )}
          </NativeDialogHeader>

          {previewState && (
            <div className="relative flex items-center justify-center bg-black/5 dark:bg-white/5 rounded-xl p-2 overflow-hidden">
              <Image
                src={previewState.images[previewState.currentIndex]}
                alt={previewState.title || '功能预览图'}
                width={1260}
                height={2720}
                className="max-h-[62vh] w-auto h-auto max-w-full object-contain rounded-lg"
              />

              {previewState.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleStepImage(-1)}
                    aria-label="上一张图片"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-black/65 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepImage(1)}
                    aria-label="下一张图片"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-black/65 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          )}

          {previewState && previewState.images.length > 1 && (
            <div className="flex items-center justify-center gap-1.5 pt-1">
              {previewState.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() =>
                    setPreviewState((prev) =>
                      prev ? { ...prev, currentIndex: idx } : prev,
                    )
                  }
                  aria-label={`切换到第 ${idx + 1} 张图片`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === previewState.currentIndex
                      ? 'w-5 bg-primary'
                      : 'w-1.5 bg-foreground/25 hover:bg-foreground/45'
                  }`}
                />
              ))}
            </div>
          )}
        </NativeDialogContent>
      </NativeDialog>
    </div>
  );
}