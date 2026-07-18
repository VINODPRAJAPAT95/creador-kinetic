import { useEffect, useRef } from "react";
import { useCountUp } from "react-countup";

/**
 * Animated number counter. Built on react-countup's `useCountUp` hook
 * rather than its default `<CountUp />` component — the hook is a named
 * export, which sidesteps a default-export/CJS-interop mismatch that some
 * bundlers hit with this package (renders "[object Object]" as an element
 * type). Starts counting only once `start` becomes true, e.g. when the
 * element scrolls into view.
 */
export default function Counter({ end, duration = 2, start = false, suffix = "" }) {
  const ref = useRef(null);
  const { start: startCounting } = useCountUp({
    ref,
    end,
    duration,
    suffix,
    startOnMount: false,
  });

  useEffect(() => {
    if (start) startCounting();
  }, [start, startCounting]);

  return <span ref={ref}>0{suffix}</span>;
}
