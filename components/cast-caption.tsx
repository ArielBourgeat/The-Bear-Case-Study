"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Signature } from "@/components/ui/signature";
import { usePageReady } from "@/components/loader";

export function CastCaption({
  name,
  actor,
  role,
  side,
}: {
  name: string;
  actor: string;
  role: string;
  side: "left" | "right";
}) {
  const ready = usePageReady();
  const [written, setWritten] = useState(false);

  useEffect(() => {
    setWritten(false);
  }, [name]);

  return (
    <div className={`cast-caption ${side}`}>
      <p className="sr-only">
        {name}. {actor}. {role}.
      </p>
      {ready ? (
        <MotionConfig reducedMotion="user">
          <div aria-hidden="true">
            <Signature
              text={name}
              fontSize={34}
              duration={0.55}
              inView
              color="#ffffff"
              onDone={() => setWritten(true)}
            />
            <div className={`cast-meta draw ${written ? "is-in" : ""}`}>
              <span>{actor}</span>
              <span>{role}</span>
            </div>
          </div>
        </MotionConfig>
      ) : null}
    </div>
  );
}
