"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "weyra-intro-seen";
const COMPANY_NAME = "Engineering and General Trading Ltd";

export function Intro() {
  const [ended, setEnded] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const previousOverflow = useRef("");

  const finish = useCallback(() => setEnded(true), []);

  useEffect(() => {
    const root = document.documentElement;

    if (root.dataset.intro === "skip") {
      setEnded(true);
      return;
    }

    window.sessionStorage.setItem(STORAGE_KEY, "1");

    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (!ended) return;
    document.body.style.overflow = previousOverflow.current;
  }, [ended]);

  useEffect(() => {
    if (ended) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkipping(true);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [ended]);

  if (ended) return null;

  return (
    <div
      className="intro"
      data-skipping={skipping ? "true" : "false"}
      onClick={() => setSkipping(true)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) finish();
      }}
    >
      <div aria-hidden="true" className="intro-body">
        <Image
          src="/images/weyra-logo-mark-light.png"
          alt=""
          width={357}
          height={278}
          priority
          sizes="120px"
          className="intro-mark"
        />

        <span className="intro-rule" />

        <span className="intro-lockup">
          <span className="intro-word">
            {"WEYRA".split("").map((letter, index) => (
              <span key={index} className="intro-letter">
                {letter}
              </span>
            ))}
          </span>

          <span className="intro-name">{COMPANY_NAME}</span>

          <span className="intro-foot">
            <span className="intro-line" />
            <span className="intro-slashes">
              <span className="intro-slash" />
              <span className="intro-slash" />
              <span className="intro-slash" />
            </span>
          </span>
        </span>
      </div>

      <p aria-hidden="true" className="intro-motto">
        Making our common dreams real.
      </p>

      <button
        type="button"
        onClick={() => setSkipping(true)}
        className="intro-skip"
        aria-label="Skip the introduction"
      >
        Skip
      </button>
    </div>
  );
}
