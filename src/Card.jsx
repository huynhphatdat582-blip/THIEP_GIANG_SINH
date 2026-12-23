import React, { useRef, useState, useEffect } from "react";

import { createRoot } from "react-dom/client";

import { flushSync } from "react-dom";

import { WISHES } from "./wish-data.js";

import "./card-react.css";

// ========================================
// VỊ TRÍ 11 ẢNH TRÊN CÂY THÔNG
// ========================================

const slots = [
  [222, 322, 70, 74, 0, true],
  [116, 381, 66, 72, 10],
  [277, 505, 65, 67, 0, true],
  [76, 559, 70, 72, 0, true],
  [181, 549, 67, 70, -5],
  [132, 715, 69, 72, 7],
  [224, 712, 48, 49, 0, true],
  [304, 667, 67, 72, -12],
  [70, 860, 68, 72, -6],
  [232, 879, 66, 71, 3],
  [345, 831, 66, 71, -12],
];

// ========================================
// THU NHỎ ẢNH ĐỂ GIẢM SỬ DỤNG RAM
// ========================================

async function thumbnail(file) {
  if (!file.type.startsWith("image/") || file.size > 20 * 1024 * 1024) {
    throw Error("Chọn ảnh tối đa 20 MB mỗi tệp.");
  }

  const url = URL.createObjectURL(file);

  const img = new Image();

  try {
    img.src = url;

    await img.decode();

    const w = img.naturalWidth;

    const h = img.naturalHeight;

    const s = Math.min(w, h);

    const c = document.createElement("canvas");

    c.width = 256;

    c.height = 256;

    const ctx = c.getContext("2d");

    ctx.drawImage(
      img,

      (w - s) / 2,

      (h - s) / 2,

      s,

      s,

      0,

      0,

      256,

      256,
    );

    return c.toDataURL("image/jpeg", 0.9);
  } catch {
    throw Error("Không đọc được ảnh. Hãy thử JPG hoặc PNG.");
  } finally {
    img.removeAttribute("src");

    URL.revokeObjectURL(url);
  }
}

// ========================================
// COMPONENT THIỆP
// ========================================

function Card({ wish, onClose, onSound }) {
  const [to, setTo] = useState("");

  const [from, setFrom] = useState("");

  const [photos, setPhotos] = useState([]);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  const input = useRef(null);

  const active = useRef(true);

  const ready = photos.length > 0;

  // ========================================
  // ĐÓNG THIỆP
  // ========================================

  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", key);

    return () => {
      active.current = false;

      window.removeEventListener("keydown", key);
    };
  }, [onClose]);

  // ========================================
  // XỬ LÝ CHỌN ẢNH
  // ========================================

  async function load(e) {
    const files = Array.from(e.target.files);

    e.target.value = "";

    if (!files.length || !to.trim() || busy) {
      return;
    }

    if (files.length > 11) {
      setError("Chỉ chọn tối đa 11 ảnh.");

      return;
    }

    setBusy(true);

    setError("");

    try {
      const list = [];

      // Xử lý lần lượt từng ảnh để hạn chế đầy RAM.

      for (const f of files) {
        list.push(await thumbnail(f));

        if (!active.current) {
          return;
        }
      }

      setPhotos(list);

      onSound?.();
    } catch (err) {
      if (active.current) {
        setError(err.message);
      }
    } finally {
      if (active.current) {
        setBusy(false);
      }
    }
  }

  return (
    <div className="rc-overlay">
      {/* CSS tối ưu điện thoại */}

      <style>{`
        @media (pointer: coarse),
               (max-width: 650px),
               (max-height: 500px) {

          .rc-overlay {
            padding: 10px;
            overflow: auto;
          }

          .rc-dialog {
            width: min(
              100%,
              calc(75dvh - 18px),
              620px
            );

            filter: none;
          }

          .rc-close {
            width: 44px;
            height: 44px;
            right: 5px;
            top: 5px;
          }

          .rc-edit {
            width: min(100%, 400px);
            margin: auto;
          }

          .rc-edit .rc-art {
            aspect-ratio: auto;
            padding: 56px 7% 26px;
            box-sizing: border-box;
          }

          .rc-edit .rc-bg {
            opacity: 0.15;
            object-fit: cover;
          }

          .rc-edit .rc-message {
            position: relative;
            inset: auto;
            width: 100%;
            height: auto;
            gap: 10px;
          }

          .rc-edit .rc-name {
            font-size: 14px;
            gap: 4px;
          }

          .rc-edit input,
          .rc-edit .rc-pick {
            font-size: 16px;
            min-height: 44px;
            padding: 8px 12px;
          }

          .rc-edit .rc-pick {
            width: 100%;
          }

          .rc-edit small {
            font-size: 13px;
          }

          .rc-letter > * {
            flex: none;
          }

          .rc-letter p,
          .rc-letter .rc-to,
          .rc-sign {
            font-size: max(12px, 3.2cqw);
            line-height: 1.4;
          }
        }
      `}</style>

      <section
        className={ready ? "rc-dialog" : "rc-dialog rc-edit"}
        role="dialog"
        aria-modal="true"
        aria-label="Thiệp Giáng sinh"
      >
        {/* Nút đóng */}

        <button
          autoFocus
          className="rc-close"
          onClick={onClose}
          aria-label="Đóng thiệp"
        >
          ×
        </button>

        <div className="rc-art">
          {/* Ảnh nền thiệp */}

          <img
            className="rc-bg"
            src={import.meta.env.BASE_URL + "images/card.webp"}
            alt=""
          />

          {/* Đính ảnh lên cây thông */}

          {ready &&
            slots.map(([x, y, w, h, a, round], i) => (
              <div
                key={i}
                className="rc-slot"
                style={{
                  left: (x / 864) * 100 + "%",

                  top: (y / 1152) * 100 + "%",

                  width: (w / 864) * 100 + "%",

                  height: (h / 1152) * 100 + "%",

                  transform: "translate(-50%,-50%) rotate(" + a + "deg)",

                  borderRadius: round ? "50%" : "2%",
                }}
              >
                <img src={photos[i % photos.length]} alt="" />
              </div>
            ))}

          {/* Nội dung thiệp */}

          <div className="rc-message">
            {ready ? (
              <div className="rc-reveal rc-letter">
                <strong className="rc-to">
                  Gửi đến {to.trim().normalize()},
                </strong>

                <p>{wish.normalize()}</p>

                {from.trim() && (
                  <div className="rc-sign">
                    Thân gửi,
                    <br />
                    {from.trim().normalize()}
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Người nhận */}

                <label className="rc-name">
                  Người nhận
                  <input
                    required
                    maxLength={40}
                    disabled={busy}
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Tên người nhận"
                  />
                </label>

                {/* Người gửi */}

                <label className="rc-name">
                  Người gửi (không bắt buộc)
                  <input
                    maxLength={40}
                    disabled={busy}
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="Tên người gửi"
                  />
                </label>

                {/* Chọn ảnh */}

                <button
                  className="rc-pick"
                  disabled={busy || !to.trim()}
                  onClick={() => input.current.click()}
                >
                  {busy ? "Đang xử lý…" : "Chọn ảnh"}
                </button>

                <small>Chọn từ 1 đến 11 ảnh để mở lời chúc</small>

                {error && <small role="alert">{error}</small>}
              </>
            )}
          </div>
        </div>

        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={load}
        />
      </section>
    </div>
  );
}

// ========================================
// KẾT NỐI REACT VỚI THREE.JS
// ========================================

export function createWishUI({ onClose, onSound }) {
  const root = createRoot(document.getElementById("react-card-root"));

  let shown = false;

  let wish = "";

  function newWish() {
    const options = WISHES.filter((w) => w !== wish);

    wish = options[Math.floor(Math.random() * options.length)] || WISHES[0];

    if (shown) {
      flushSync(() =>
        root.render(<Card wish={wish} onClose={onClose} onSound={onSound} />),
      );
    }
  }

  return {
    show() {
      shown = true;

      newWish();
    },

    hide(callback) {
      shown = false;

      flushSync(() => root.render(null));

      callback?.();
    },

    newWish,

    get shown() {
      return shown;
    },
  };
}
