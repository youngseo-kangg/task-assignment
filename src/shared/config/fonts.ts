import localFont from "next/font/local";

/**
 * Pretendard variable font (assignment requires Pretendard).
 * Exposed as the CSS variable `--font-pretendard`, wired into Tailwind's
 * `--font-sans` token in globals.css.
 */
export const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});
