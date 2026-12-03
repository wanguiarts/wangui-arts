export type MethodId =
  | "uzi"
  | "printmaking"
  | "installations"
  | "painting"
  | "portraiture"
  | "sculpture"
  | "photography"
  | "misc"
  | "early";

export type Artwork = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Pattern = "zig" | "tri" | "adire" | "mud" | "dots" | "kente";

export type Method = {
  id: MethodId;
  title: string;
  label: string;
  description: string;
  /** Section colours */
  bg: string;
  fg: string;
  heading: string;
  pattern: Pattern;
  /** Indexes into works[id] shown on the homepage */
  featured: number[];
  shownAt?: string;
};

export type Exhibition = {
  status: "Current" | "Upcoming" | "Past";
  title: string;
  venue: string;
  dates: string;
};
