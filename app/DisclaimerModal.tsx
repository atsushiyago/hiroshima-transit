"use client";

import React, { useEffect } from "react";

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  issuesUrl: string;
}

export function DisclaimerModal({ isOpen, onClose, issuesUrl }: DisclaimerModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.68)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "rgba(15, 23, 42, 0.97)",
          color: "#ffffff",
          border: "1px solid rgba(148, 163, 184, 0.45)",
          borderRadius: 10,
          boxShadow: "0 24px 48px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.08)",
          width: "100%",
          maxWidth: 600,
          maxHeight: "85vh",
          display: "flex",
          flexDirection: "column",
          fontFamily: "sans-serif",
          fontSize: 14,
          lineHeight: 1.75,
        }}
      >
        {/* ヘッダー */}
        <div
          style={{
            padding: "14px 18px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            background: "rgba(30, 41, 59, 0.7)",
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
          }}
        >
          <div id="disclaimer-modal-title" style={{ fontSize: 16, fontWeight: "bold", color: "#ffffff" }}>
            免責事項・データについて
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            style={{
              background: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              borderRadius: 6,
              color: "#ffffff",
              fontSize: 14,
              fontWeight: "bold",
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* 本文 */}
        <div style={{ padding: "18px 20px", overflowY: "auto", color: "#ffffff" }}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: "bold", fontSize: 14.5, marginBottom: 4, color: "#ffffff" }}>
              お問い合わせ先
            </div>
            <p style={{ margin: 0, color: "#ffffff" }}>
              本アプリの内容（表示される情報を含む）や操作に関するお問い合わせは、
              <a
                href={issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#7dd3fc", textDecoration: "underline", fontWeight: "bold" }}
              >
                GitHub Issues
              </a>
              よりご連絡ください。
            </p>
          </div>

          <div>
            <div style={{ fontWeight: "bold", fontSize: 14.5, marginBottom: 6, color: "#ffffff" }}>
              免責事項
            </div>
            <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10, color: "#ffffff" }}>
              <li>
                本アプリで表示される情報・算出結果（交通空白地の可視化判定、勾配・歩行プロファイルを考慮した実効歩行距離・徒歩時間、仮設バス停・モビリティハブ配置シミュレーション結果 等）は、公開オープンデータおよび独自の仮定・計算モデルに基づく参考試算値です。
              </li>
              <li>
                実際の運行計画・ダイヤ・行政判断等を代替するものではなく、データ提供元（国土交通省 Project PLATEAU、国土地理院、OpenStreetMap、公共交通オープンデータ 等）やコンテスト主催者の公式見解を示すものではありません。
              </li>
              <li>
                本アプリの内容（表示される情報を含む）や操作に関するお問い合わせは、主催者・関係自治体・交通事業者等へ直接行わず、上記の GitHub Issues までお願いいたします。
              </li>
              <li>
                本アプリの利用により生じたいかなる損害についても、制作者は一切の責任を負いかねます。
              </li>
            </ol>
          </div>
        </div>

        {/* フッター */}
        <div
          style={{
            padding: "12px 18px",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            background: "rgba(30, 41, 59, 0.45)",
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
          }}
        >
          <a
            href={issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="legend-footer-btn"
            style={{
              width: "auto",
              padding: "7px 14px",
              fontSize: 13,
            }}
          >
            <span>お問い合わせ（GitHub Issues）</span>
            <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: "7px 18px",
              borderRadius: 6,
              border: "1px solid rgba(148, 163, 184, 0.6)",
              background: "rgba(51, 65, 85, 0.9)",
              color: "#ffffff",
              fontSize: 13,
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
