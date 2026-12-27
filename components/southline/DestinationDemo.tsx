"use client";

import { useState } from "react";
import { content, type Lang } from "@/lib/content";
import { home } from "@/lib/home-content";
import { track } from "@/lib/analytics";
import s from "./Home.module.css";

export default function DestinationDemo({ lang }: { lang: Lang }) {
  const [on, setOn] = useState(0);
  const d = home[lang].demo;
  const schedule = content[lang].touchpoint.schedule;
  const screen = d.screens[on] ?? d.screens[0];

  return (
    <div className={s.demo}>
      <div className={s.demoList} role="group" aria-label={d.pick}>
        {schedule.map((x, i) => (
          <button
            key={x.when}
            type="button"
            aria-pressed={i === on}
            onClick={() => {
              setOn(i);
              track("snaplink_demo_activate", { destination: String(i) });
            }}
          >
            <span>{x.when}</span>
            <strong>{x.dest}</strong>
          </button>
        ))}
      </div>
      <figure className={s.phoneWrap}>
        <div className={s.phone} aria-live="polite">
          <p className={s.phoneTitle}>{screen.title}</p>
          <p className={s.phoneAction}>{screen.action}</p>
        </div>
        <figcaption>{d.sample}</figcaption>
      </figure>
    </div>
  );
}
