import {
  Inter,
  Source_Serif_4,
} from "next/font/google";

// import localFont from "next/font/local";

// -------------------------
// GOOGLE FONTS
// -------------------------

export const sansFont = Inter({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--typeface-sans",
  display: "swap",
});

export const serifFont = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--typeface-serif",
  display: "swap",
  preload: false,
});

// -------------------------
// LOCAL FONTS
// -------------------------
/*
export const customFont = localFont({
  src: [
    {
      path: "./fonts/local/Custom-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/local/Custom-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/local/Custom-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],

  variable: "--typeface-custom",
  display: "swap",
});
*/
// -------------------------
// ACTIVE FONTS
// -------------------------

export const fontVariables = [
  sansFont.variable,
  serifFont.variable,
  //customFont.variable,
].join(" ");