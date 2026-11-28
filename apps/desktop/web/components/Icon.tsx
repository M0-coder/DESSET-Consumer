const paths = {
 home:"M3 10l9-7 9 7v11H3z M9 21v-7h6v7",
 store:"M3 9l2-6h14l2 6v4H3z M5 13v8h14v-8 M9 21v-5h6v5",
 car:"M5 11l2-6h10l2 6 M3 11h18v8H3z M5 19v2 M19 19v2 M7 15h1 M16 15h1",
 bag:"M4 7h16v14H4z M9 9V6a3 3 0 0 1 6 0v3",
 bed:"M3 5v16 M21 21V10H9v5 M3 15h18 M5 8h4v4H5z",
 brief:"M3 7h18v14H3z M8 7V4h8v3 M3 13h18",
 receipt:"M5 3h14v18l-3-2-4 2-4-2-3 2z M9 8h6 M9 12h6",
 heart:"M20.8 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 22l8.8-8.6a5.4 5.4 0 0 0 0-7.6z",
 message:"M21 11a9 9 0 0 1-9 9H4l2-4a9 9 0 1 1 15-5z",
 help:"M3 13v-2a9 9 0 0 1 18 0v2 M3 12h3v7H3z M21 12h-3v7h3z M18 19v2h-6",
 settings:"M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2 M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
 pin:"M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
 search:"M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16 16l5 5",
 bell:"M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
 cart:"M2 3h3l3 13h11l3-10H6 M9 19v2 M18 19v2",
 chevron:"M7 10l5 5 5-5",right:"M9 6l6 6-6 6",arrow:"M4 12h15m-6-6 6 6-6 6",plus:"M12 5v14M5 12h14",x:"M6 6l12 12M18 6L6 18",
 image:"M3 3h18v18H3z M3 17l6-6 4 4 3-3 5 5 M15 7h2"
} as const;
export type IconName=keyof typeof paths;
export function Icon({name}:{name:IconName}) {return <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]}/></svg>;}
