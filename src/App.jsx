import "@fontsource/noto-serif/latin-400.css";

import "@fontsource/noto-serif/vietnamese-400.css";

import "@fontsource/noto-serif/latin-400-italic.css";

import "@fontsource/noto-serif/vietnamese-400-italic.css";

import "@fontsource/noto-sans/latin-400.css";

import "@fontsource/noto-sans/vietnamese-400.css";

import "@fontsource/noto-sans/latin-700.css";

import "@fontsource/noto-sans/vietnamese-700.css";

import React, { useEffect } from "react";

import { createRoot } from "react-dom/client";

import shell from "./scene-shell.html?raw";

function App() {
  useEffect(() => {
    async function start() {
      const fatal = document.getElementById("fatal");

      try {
        // Khởi tạo Three.js

        await import("./main.js");

        if (fatal.hidden || document.querySelector("#world canvas")) {
          return;
        }

        // Hỗ trợ điện thoại không chạy được WebGL

        const { createWishUI } = await import("./Card.jsx");

        const ui = createWishUI({
          onClose: () => ui.hide(),
        });

        const button = document.createElement("button");

        button.textContent = "Mở thiệp 2D";

        button.onclick = () => {
          ui.show();
        };

        fatal.appendChild(button);

        document.getElementById("fatal-text").textContent =
          "Bạn vẫn có thể chọn ảnh và mở lời chúc.";
      } catch (e) {
        document.getElementById("loading").hidden = true;

        fatal.hidden = false;

        document.getElementById("fatal-text").textContent = e.message;
      }
    }

    start();
  }, []);

  return (
    <>
      <style>{`

        /* ========================================
           RESPONSIVE ĐIỆN THOẠI
        ======================================== */

        @media (max-width: 680px),
               (pointer: coarse) and (max-width: 1024px) {

          #world,
          .hero,
          #headline,
          .bottom,
          .bottom * {
            transition: none !important;
          }

          :root {
            --safe-top: env(
              safe-area-inset-top,
              0px
            );

            --safe-bottom: env(
              safe-area-inset-bottom,
              0px
            );

            -webkit-text-size-adjust: 100%;
            text-size-adjust: 100%;
          }

          /* ========================================
             ẨN CÁC DÒNG CHỮ PHỤ
          ======================================== */

          .brand small,
          .hero .eyebrow,
          #music .player-text,
          #music .music-wave,
          .bottom .controls button > span:not(.control-icon) {
            display: none;
          }

          /* ========================================
             LOGO GÓC TRÁI
          ======================================== */

          .topbar {
            top: calc(var(--safe-top) + 10px);

            left: max(
              14px,
              env(safe-area-inset-left)
            );
          }

          .brand {
            font-size: 9px;
            gap: 6px;
            white-space: nowrap;
          }

          .brand-icon {
            font-size: 23px;
          }

          /* ========================================
             MÁY PHÁT NHẠC GÓC PHẢI
          ======================================== */

          #music.real-turntable-player {
            top: calc(var(--safe-top) + 2px);

            right: max(
              10px,
              env(safe-area-inset-right)
            );

            bottom: auto;

            width: 56px;

            min-height: 44px;

            justify-content: center;
          }

          /* ========================================
             TIÊU ĐỀ MERRY CHRISTMAS
          ======================================== */

          .hero {
            top: calc(
              var(--safe-top) + 46px
            );
          }

          #headline {
            font-size: min(
              7vw,
              4.5dvh,
              36px
            );

            line-height: 1.2;

            white-space: nowrap;

            gap: 0.24em;
          }

          /* ========================================
             THÔNG BÁO
          ======================================== */

          #toast {
            top: calc(
              var(--safe-top) +
              52px +
              min(8.4vw, 5.4dvh, 44px)
            );

            width: max-content;

            max-width: 94vw;

            font-size: 11px;

            padding: 5px 9px;
          }

          /* ========================================
             KHUNG HIỂN THỊ CÂY THÔNG

             Chừa khoảng trống phía dưới
             cho thanh chức năng.
          ======================================== */

          #world {
            top: calc(
              var(--safe-top) + 30px
            );

            bottom: calc(
              var(--safe-bottom) + 68px
            );
          }

          /* ========================================
             THANH CHỨC NĂNG PHÍA DƯỚI
          ======================================== */

          .bottom {
            left: 50%;

            bottom: calc(
              var(--safe-bottom) + 8px
            );

            transform: translateX(-50%);

            max-width: 96vw;

            flex-direction: row;

            align-items: center;

            gap: 8px;
          }

          .bottom .controls {
            flex-direction: row;

            padding: 3px;

            gap: 2px;
          }

          /* ========================================
             KÍCH THƯỚC CÁC NÚT
          ======================================== */

          .bottom .controls button,
          .bottom .gift-picker button {
            width: min(13vw, 44px);

            height: 44px;

            min-height: 44px;

            padding: 0;

            justify-content: center;
          }

          /* ========================================
             NÚT MỞ HỘP QUÀ
          ======================================== */

          .bottom .gift-picker {
            max-width: calc(
              94vw -
              min(52vw, 176px) -
              24px
            );

            overflow-x: auto;

            scrollbar-width: none;
          }

          .bottom .gift-picker button {
            flex-shrink: 0;
          }
        }

        /* ========================================
           ĐIỆN THOẠI XOAY NGANG
        ======================================== */

        @media (orientation: landscape)
               and (max-height: 550px),

               (orientation: landscape)
               and (pointer: coarse)
               and (max-width: 1024px) {

          .brand,
          .hero .eyebrow,
          #toast {
            display: none;
          }

          /* Tiêu đề */

          .hero {
            top: calc(
              env(safe-area-inset-top) + 6px
            );
          }

          #headline {
            font-size: min(
              5.5dvh,
              30px
            );
          }

          /* Khung cây thông */

          #world {
            top: env(safe-area-inset-top);

            bottom: env(safe-area-inset-bottom);
          }

          /* Thanh chức năng bên trái */

          .bottom {
            left: max(
              8px,
              env(safe-area-inset-left)
            );

            bottom: calc(
              env(safe-area-inset-bottom) + 6px
            );

            transform: none;

            flex-direction: column;

            max-width: 54px;
          }

          .bottom .controls {
            flex-direction: column;
          }

          .bottom .gift-picker {
            max-width: 46px;
          }

          .bottom .controls button,
          .bottom .gift-picker button {
            width: 42px;

            height: min(
              15dvh,
              42px
            );

            min-height: 0;
          }
        }

      `}</style>

      {/* Giao diện cây thông */}

      <div
        dangerouslySetInnerHTML={{
          __html: shell.replaceAll(
            'src="/images/',
            `src="${import.meta.env.BASE_URL}images/`,
          ),
        }}
      />

      {/* Giao diện thiệp React */}

      <div id="react-card-root" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
