"use client";

import { useEffect } from "react";
import { afterIntro } from "@/lib/intro";

const SELECTOR = ".rv, .rw";

/**
 * Mounted once: adds `in` to every `.rv` and `.rw` element when it enters the
 * screen. It also watches for elements added later, because a new page (or a
 * part of one that streams in) arrives after this component has mounted.
 */
export function RevealObserver() {
  useEffect(() => {
    let intersection: IntersectionObserver | undefined;
    let mutation: MutationObserver | undefined;

    const stopWaiting = afterIntro(() => {
      intersection = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("in");
            intersection?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );

      const watch = (root: ParentNode) => {
        root.querySelectorAll(SELECTOR).forEach((el) => {
          if (!el.classList.contains("in")) intersection?.observe(el);
        });
      };
      watch(document);

      mutation = new MutationObserver((records) => {
        for (const record of records) {
          record.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            if (node.matches(SELECTOR) && !node.classList.contains("in")) intersection?.observe(node);
            watch(node);
          });
        }
      });
      mutation.observe(document.body, { childList: true, subtree: true });
    });

    return () => {
      stopWaiting();
      intersection?.disconnect();
      mutation?.disconnect();
    };
  }, []);

  return null;
}
