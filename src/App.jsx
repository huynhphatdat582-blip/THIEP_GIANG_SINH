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
        // Khởi tạo cảnh Three.js

        await import("./main.js");

        if (fatal.hidden || document.querySelector("#world canvas")) {
          return;
        }

        // Mở thiệp 2D khi không khởi tạo được WebGL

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
      <div
        dangerouslySetInnerHTML={{
          __html: shell.replaceAll(
            'src="/images/',
            `src="${import.meta.env.BASE_URL}images/`,
          ),
        }}
      />

      <div id="react-card-root" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
