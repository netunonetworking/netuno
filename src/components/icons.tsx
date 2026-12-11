"use client";

/*
 * Ícones no padrão lucide (mesmos traços usados no design).
 * Gerado a partir do design: cada ícone é um conjunto de nós SVG 24x24.
 */
import { createElement, forwardRef, type SVGProps } from "react";

type IconNode = ReadonlyArray<readonly [string, Record<string, string>]>;

export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  size?: number | string;
  absoluteStrokeWidth?: boolean;
};

export type IconComponent = ReturnType<typeof createIcon>;

function hasA11yProp(props: Record<string, unknown>) {
  return Object.keys(props).some(
    (key) => (key.startsWith("aria-") || key === "role" || key === "title") && props[key] != null,
  );
}

function createIcon(name: string, displayName: string, node: IconNode, aliases: string[] = []) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { color = "currentColor", size = 24, width, height, strokeWidth = 2, absoluteStrokeWidth = false, className, children, ...rest },
    ref,
  ) {
    const w = width ?? size;
    const h = height ?? size;
    const stroke = absoluteStrokeWidth ? (Number(strokeWidth) * 24) / Number(w) : strokeWidth;
    const classes = [
      "lucide",
      `lucide-${name}`,
      ...aliases.map((alias) => `lucide-${alias}`),
      ...(className ? className.split(/\s+/) : []),
    ].filter(Boolean);
    return createElement(
      "svg",
      {
        ref,
        xmlns: "http://www.w3.org/2000/svg",
        width: w,
        height: h,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: stroke,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: [...new Set(classes)].join(" "),
        ...(hasA11yProp(rest) ? {} : { "aria-hidden": "true" }),
        ...rest,
      },
      ...node.map(([tag, attrs]) => createElement(tag, attrs)),
      children,
    );
  });
  Icon.displayName = displayName;
  return Icon;
}

export const ArrowDown = createIcon("arrow-down", "ArrowDown", [["path",{"d":"M12 5v14","key":"s699le"}],["path",{"d":"m19 12-7 7-7-7","key":"1idqje"}]]);

export const ArrowUp = createIcon("arrow-up", "ArrowUp", [["path",{"d":"m5 12 7-7 7 7","key":"hav0vg"}],["path",{"d":"M12 19V5","key":"x0mq9r"}]]);

export const ArrowUpRight = createIcon("arrow-up-right", "ArrowUpRight", [["path",{"d":"M7 7h10v10","key":"1tivn9"}],["path",{"d":"M7 17 17 7","key":"1vkiza"}]]);

export const Award = createIcon("award", "Award", [["path",{"d":"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526","key":"1yiouv"}],["circle",{"cx":"12","cy":"8","r":"6","key":"1vp47v"}]]);

export const Bot = createIcon("bot", "Bot", [["path",{"d":"M12 8V4H8","key":"hb8ula"}],["rect",{"width":"16","height":"12","x":"4","y":"8","rx":"2","key":"enze0r"}],["path",{"d":"M2 14h2","key":"vft8re"}],["path",{"d":"M20 14h2","key":"4cs60a"}],["path",{"d":"M15 13v2","key":"1xurst"}],["path",{"d":"M9 13v2","key":"rq6x2g"}]]);

export const Boxes = createIcon("boxes", "Boxes", [["path",{"d":"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z","key":"1qlbk4"}],["path",{"d":"m7 16.5-4.74-2.85","key":"1o9zyk"}],["path",{"d":"m7 16.5 5-3","key":"va8pkn"}],["path",{"d":"M7 16.5v5.17","key":"jnp8gn"}],["path",{"d":"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z","key":"5rf302"}],["path",{"d":"m17 16.5-5-3","key":"8arw3v"}],["path",{"d":"m17 16.5 4.74-2.85","key":"8rfmw"}],["path",{"d":"M17 16.5v5.17","key":"k6z78m"}],["path",{"d":"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z","key":"l0qva1"}],["path",{"d":"M12 8 7.26 5.15","key":"1vbdud"}],["path",{"d":"m12 8 4.74-2.85","key":"3rx089"}],["path",{"d":"M12 13.5V8","key":"1io7kd"}]]);

export const Briefcase = createIcon("briefcase", "Briefcase", [["path",{"d":"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16","key":"jecpp"}],["rect",{"width":"20","height":"14","x":"2","y":"6","rx":"2","key":"i6l2r4"}]]);

export const CalendarDays = createIcon("calendar-days", "CalendarDays", [["path",{"d":"M8 2v3","key":"1ioesn"}],["path",{"d":"M16 2v3","key":"otl347"}],["rect",{"x":"3","y":"3","width":"18","height":"18","rx":"2","key":"h1oib"}],["path",{"d":"M3 9h18","key":"1pudct"}],["path",{"d":"M8 13h.01","key":"1sbv64"}],["path",{"d":"M12 13h.01","key":"y0uutt"}],["path",{"d":"M16 13h.01","key":"wip0gl"}],["path",{"d":"M8 17h.01","key":"p3bg7i"}],["path",{"d":"M12 17h.01","key":"p32p05"}],["path",{"d":"M16 17h.01","key":"ql8jdd"}]]);

export const Car = createIcon("car", "Car", [["path",{"d":"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2","key":"5owen"}],["circle",{"cx":"7","cy":"17","r":"2","key":"u2ysq9"}],["path",{"d":"M9 17h6","key":"r8uit2"}],["circle",{"cx":"17","cy":"17","r":"2","key":"axvx0g"}]]);

export const ChartColumn = createIcon("chart-column", "ChartColumn", [["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16","key":"c24i48"}],["path",{"d":"M18 17V9","key":"2bz60n"}],["path",{"d":"M13 17V5","key":"1frdt8"}],["path",{"d":"M8 17v-3","key":"17ska0"}]], ["bar-chart-3"]);

export const ChartNoAxesColumn = createIcon("chart-no-axes-column", "ChartNoAxesColumn", [["path",{"d":"M5 21v-6","key":"1hz6c0"}],["path",{"d":"M12 21V3","key":"1lcnhd"}],["path",{"d":"M19 21V9","key":"unv183"}]], ["bar-chart-2"]);

export const Check = createIcon("check", "Check", [["path",{"d":"M20 6 9 17l-5-5","key":"1gmf2c"}]]);

export const ChevronDown = createIcon("chevron-down", "ChevronDown", [["path",{"d":"m6 9 6 6 6-6","key":"qrunsl"}]]);

export const ChevronLeft = createIcon("chevron-left", "ChevronLeft", [["path",{"d":"m15 18-6-6 6-6","key":"1wnfg3"}]]);

export const ChevronRight = createIcon("chevron-right", "ChevronRight", [["path",{"d":"m9 18 6-6-6-6","key":"mthhwq"}]]);

export const Clock = createIcon("clock", "Clock", [["circle",{"cx":"12","cy":"12","r":"10","key":"1mglay"}],["path",{"d":"M12 6v6l4 2","key":"mmk7yg"}]]);

export const CodeXml = createIcon("code-xml", "CodeXml", [["path",{"d":"m18 16 4-4-4-4","key":"1inbqp"}],["path",{"d":"m6 8-4 4 4 4","key":"15zrgr"}],["path",{"d":"m14.5 4-5 16","key":"e7oirm"}]], ["code-2"]);

export const Cookie = createIcon("cookie", "Cookie", [["path",{"d":"M11 17h.01","key":"dukryu"}],["path",{"d":"M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2","key":"1dpyb0"}],["path",{"d":"M12 12h.01","key":"1mp3jc"}],["path",{"d":"M16 16h.01","key":"1f9h7w"}],["path",{"d":"M16 3h.01","key":"ll0zb8"}],["path",{"d":"M21 4h.01","key":"uw58yv"}],["path",{"d":"M21 8h.01","key":"17axm7"}],["path",{"d":"M7 14h.01","key":"1qa3f1"}],["path",{"d":"M9 8h.01","key":"1jwowd"}]]);

export const CornerDownLeft = createIcon("corner-down-left", "CornerDownLeft", [["path",{"d":"M20 4v7a4 4 0 0 1-4 4H4","key":"6o5b7l"}],["path",{"d":"m9 10-5 5 5 5","key":"1kshq7"}]]);

export const Dumbbell = createIcon("dumbbell", "Dumbbell", [["path",{"d":"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z","key":"9m4mmf"}],["path",{"d":"m2.5 21.5 1.4-1.4","key":"17g3f0"}],["path",{"d":"m20.1 3.9 1.4-1.4","key":"1qn309"}],["path",{"d":"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z","key":"1t2c92"}],["path",{"d":"m9.6 14.4 4.8-4.8","key":"6umqxw"}]]);

export const FileText = createIcon("file-text", "FileText", [["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z","key":"1oefj6"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5","key":"wfsgrz"}],["path",{"d":"M10 9H8","key":"b1mrlr"}],["path",{"d":"M16 13H8","key":"t4e002"}],["path",{"d":"M16 17H8","key":"z1uh3a"}]]);

export const Funnel = createIcon("funnel", "Funnel", [["path",{"d":"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z","key":"sc7q7i"}]], ["filter"]);

export const Globe = createIcon("globe", "Globe", [["circle",{"cx":"12","cy":"12","r":"10","key":"1mglay"}],["path",{"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20","key":"13o1zl"}],["path",{"d":"M2 12h20","key":"9i4pu4"}]]);

export const Handshake = createIcon("handshake", "Handshake", [["path",{"d":"m11 17 2 2a1 1 0 1 0 3-3","key":"efffak"}],["path",{"d":"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4","key":"9pr0kb"}],["path",{"d":"m21 3 1 11h-2","key":"1tisrp"}],["path",{"d":"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3","key":"1uvwmv"}],["path",{"d":"M3 4h8","key":"1ep09j"}]]);

export const HardDrive = createIcon("hard-drive", "HardDrive", [["path",{"d":"M10 16h.01","key":"1bzywj"}],["path",{"d":"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z","key":"18tbho"}],["path",{"d":"M21.946 12.013H2.054","key":"zqlbp7"}],["path",{"d":"M6 16h.01","key":"1pmjb7"}]]);

export const HeartHandshake = createIcon("heart-handshake", "HeartHandshake", [["path",{"d":"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762","key":"17lmqv"}]]);

export const Languages = createIcon("languages", "Languages", [["path",{"d":"m5 8 6 6","key":"1wu5hv"}],["path",{"d":"m4 14 6-6 2-3","key":"1k1g8d"}],["path",{"d":"M2 5h12","key":"or177f"}],["path",{"d":"M7 2h1","key":"1t2jsx"}],["path",{"d":"m22 22-5-10-5 10","key":"don7ne"}],["path",{"d":"M14 18h6","key":"1m8k6r"}]]);

export const Layers = createIcon("layers", "Layers", [["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z","key":"zw3jo"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12","key":"1wduqc"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17","key":"kqbvx6"}]], ["layers-3"]);

export const LayoutGrid = createIcon("layout-grid", "LayoutGrid", [["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1","key":"1g98yp"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1","key":"6d4xhi"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1","key":"nxv5o0"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1","key":"1bb6yr"}]]);

export const LayoutTemplate = createIcon("layout-template", "LayoutTemplate", [["rect",{"width":"18","height":"7","x":"3","y":"3","rx":"1","key":"f1a2em"}],["rect",{"width":"9","height":"7","x":"3","y":"14","rx":"1","key":"jqznyg"}],["rect",{"width":"5","height":"7","x":"16","y":"14","rx":"1","key":"q5h2i8"}]]);

export const LinkHorizontal = createIcon("link-horizontal", "LinkHorizontal", [["path",{"d":"M9 17H7A5 5 0 0 1 7 7h2","key":"8i5ue5"}],["path",{"d":"M15 7h2a5 5 0 1 1 0 10h-2","key":"1b9ql8"}],["line",{"x1":"8","x2":"16","y1":"12","y2":"12","key":"1jonct"}]], ["link-2"]);

export const LoaderCircle = createIcon("loader-circle", "LoaderCircle", [["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56","key":"13zald"}]], ["loader-2"]);

export const Mail = createIcon("mail", "Mail", [["path",{"d":"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7","key":"132q7q"}],["rect",{"x":"2","y":"4","width":"20","height":"16","rx":"2","key":"izxlao"}]]);

export const Map = createIcon("map", "Map", [["path",{"d":"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z","key":"169xi5"}],["path",{"d":"M15 5.764v15","key":"1pn4in"}],["path",{"d":"M9 3.236v15","key":"1uimfh"}]]);

export const MapPin = createIcon("map-pin", "MapPin", [["path",{"d":"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0","key":"1r0f0z"}],["circle",{"cx":"12","cy":"10","r":"3","key":"ilqhr7"}]]);

export const Megaphone = createIcon("megaphone", "Megaphone", [["path",{"d":"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z","key":"q8bfy3"}],["path",{"d":"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14","key":"1853fq"}],["path",{"d":"M8 6v8","key":"15ugcq"}]]);

export const Menu = createIcon("menu", "Menu", [["path",{"d":"M4 5h16","key":"1tepv9"}],["path",{"d":"M4 12h16","key":"1lakjw"}],["path",{"d":"M4 19h16","key":"1djgab"}]]);

export const MessageCircle = createIcon("message-circle", "MessageCircle", [["path",{"d":"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719","key":"1sd12s"}]]);

export const Package = createIcon("package", "Package", [["path",{"d":"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z","key":"1a0edw"}],["path",{"d":"M12 22V12","key":"d0xqtd"}],["polyline",{"points":"3.29 7 12 12 20.71 7","key":"ousv84"}],["path",{"d":"m7.5 4.27 9 5.15","key":"1c824w"}]]);

export const PenLine = createIcon("pen-line", "PenLine", [["path",{"d":"M13 21h8","key":"1jsn5i"}],["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z","key":"1a8usu"}]], ["edit-3"]);

export const Percent = createIcon("percent", "Percent", [["line",{"x1":"19","x2":"5","y1":"5","y2":"19","key":"1x9vlm"}],["circle",{"cx":"6.5","cy":"6.5","r":"2.5","key":"4mh3h7"}],["circle",{"cx":"17.5","cy":"17.5","r":"2.5","key":"1mdrzq"}]]);

export const PersonWheelchairMobility = createIcon("person-wheelchair-mobility", "PersonWheelchairMobility", [["path",{"d":"M13.76 17.5a5 5 0 0 0-6.88-6","key":"2qq6rc"}],["path",{"d":"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13","key":"7ev2qy"}],["path",{"d":"M4.24 14.5a5 5 0 0 0 6.88 6","key":"10kmtu"}],["path",{"d":"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5","key":"gw8268"}],["circle",{"cx":"16","cy":"4","r":"1","fill":"currentColor","key":"1j6u0g"}]], ["accessibility"]);

export const Plug = createIcon("plug", "Plug", [["path",{"d":"M12 22v-5","key":"1ega77"}],["path",{"d":"M15 8V2","key":"18g5xt"}],["path",{"d":"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z","key":"1xoxul"}],["path",{"d":"M9 8V2","key":"14iosj"}]]);

export const Plus = createIcon("plus", "Plus", [["path",{"d":"M5 12h14","key":"1ays0h"}],["path",{"d":"M12 5v14","key":"s699le"}]]);

export const Puzzle = createIcon("puzzle", "Puzzle", [["path",{"d":"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z","key":"w46dr5"}]]);

export const RefreshCw = createIcon("refresh-cw", "RefreshCw", [["path",{"d":"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8","key":"v9h5vc"}],["path",{"d":"M21 3v5h-5","key":"1q7to0"}],["path",{"d":"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16","key":"3uifl3"}],["path",{"d":"M8 16H3v5","key":"1cv678"}]]);

export const Rocket = createIcon("rocket", "Rocket", [["path",{"d":"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5","key":"qeys4"}],["path",{"d":"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09","key":"u4xsad"}],["path",{"d":"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z","key":"676m9"}],["path",{"d":"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05","key":"92ym6u"}]]);

export const Scale = createIcon("scale", "Scale", [["path",{"d":"M12 3v18","key":"108xh3"}],["path",{"d":"m19 8 3 8a5 5 0 0 1-6 0zV7","key":"zcdpyk"}],["path",{"d":"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1","key":"1yorad"}],["path",{"d":"m5 8 3 8a5 5 0 0 1-6 0zV7","key":"eua70x"}],["path",{"d":"M7 21h10","key":"1b0cd5"}]]);

export const Scissors = createIcon("scissors", "Scissors", [["circle",{"cx":"6","cy":"6","r":"3","key":"1lh9wr"}],["path",{"d":"M8.12 8.12 12 12","key":"1alkpv"}],["path",{"d":"M20 4 8.12 15.88","key":"xgtan2"}],["circle",{"cx":"6","cy":"18","r":"3","key":"fqmcym"}],["path",{"d":"M14.8 14.8 20 20","key":"ptml3r"}]]);

export const Search = createIcon("search", "Search", [["path",{"d":"m21 21-4.34-4.34","key":"14j7rj"}],["circle",{"cx":"11","cy":"11","r":"8","key":"4ej97u"}]]);

export const ShieldCheck = createIcon("shield-check", "ShieldCheck", [["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z","key":"oel41y"}],["path",{"d":"m9 12 2 2 4-4","key":"dzmm74"}]]);

export const ShoppingCart = createIcon("shopping-cart", "ShoppingCart", [["path",{"d":"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18","key":"uebgi3"}],["path",{"d":"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25","key":"1j7c9p"}],["circle",{"cx":"18","cy":"20","r":"2","key":"t9985n"}],["circle",{"cx":"8","cy":"20","r":"2","key":"ckkr5m"}]]);

export const SlidersHorizontal = createIcon("sliders-horizontal", "SlidersHorizontal", [["path",{"d":"M10 5H3","key":"1qgfaw"}],["path",{"d":"M12 19H3","key":"yhmn1j"}],["path",{"d":"M14 3v4","key":"1sua03"}],["path",{"d":"M16 17v4","key":"1q0r14"}],["path",{"d":"M21 12h-9","key":"1o4lsq"}],["path",{"d":"M21 19h-5","key":"1rlt1p"}],["path",{"d":"M21 5h-7","key":"1oszz2"}],["path",{"d":"M8 10v4","key":"tgpxqk"}],["path",{"d":"M8 12H3","key":"a7s4jb"}]]);

export const Smartphone = createIcon("smartphone", "Smartphone", [["rect",{"x":"6","y":"2","width":"12","height":"20","rx":"2","ry":"2","key":"681lq1"}],["path",{"d":"M12 18h.01","key":"mhygvu"}]]);

export const Sparkles = createIcon("sparkles", "Sparkles", [["path",{"d":"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z","key":"1s2grr"}],["path",{"d":"M20 2v4","key":"1rf3ol"}],["path",{"d":"M22 4h-4","key":"gwowj6"}],["circle",{"cx":"4","cy":"20","r":"2","key":"6kqj1y"}]], ["stars"]);

export const Split = createIcon("split", "Split", [["path",{"d":"M16 3h5v5","key":"1806ms"}],["path",{"d":"M8 3H3v5","key":"15dfkv"}],["path",{"d":"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3","key":"1qrqzj"}],["path",{"d":"m15 9 6-6","key":"ko1vev"}]]);

export const SquarePen = createIcon("square-pen", "SquarePen", [["path",{"d":"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7","key":"1m0v6g"}],["path",{"d":"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z","key":"ohrbg2"}]], ["pen-box","edit","pen-square"]);

export const Stethoscope = createIcon("stethoscope", "Stethoscope", [["path",{"d":"M11 2v2","key":"1539x4"}],["path",{"d":"M5 2v2","key":"1yf1q8"}],["path",{"d":"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1","key":"rb5t3r"}],["path",{"d":"M8 15a6 6 0 0 0 12 0v-3","key":"x18d4x"}],["circle",{"cx":"20","cy":"10","r":"2","key":"ts1r5v"}]]);

export const Store = createIcon("store", "Store", [["path",{"d":"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5","key":"slp6dd"}],["path",{"d":"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244","key":"o0xfot"}],["path",{"d":"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05","key":"wn3emo"}]]);

export const Tag = createIcon("tag", "Tag", [["path",{"d":"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z","key":"vktsd0"}],["circle",{"cx":"7.5","cy":"7.5","r":".5","fill":"currentColor","key":"kqv944"}]]);

export const Truck = createIcon("truck", "Truck", [["path",{"d":"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2","key":"wrbu53"}],["path",{"d":"M15 18H9","key":"1lyqi6"}],["path",{"d":"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14","key":"lysw3i"}],["circle",{"cx":"17","cy":"18","r":"2","key":"332jqn"}],["circle",{"cx":"7","cy":"18","r":"2","key":"19iecd"}]]);

export const Users = createIcon("users", "Users", [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2","key":"1yyitq"}],["path",{"d":"M16 3.128a4 4 0 0 1 0 7.744","key":"16gr8j"}],["path",{"d":"M22 21v-2a4 4 0 0 0-3-3.87","key":"kshegd"}],["circle",{"cx":"9","cy":"7","r":"4","key":"nufk8"}]]);

export const Wallet = createIcon("wallet", "Wallet", [["path",{"d":"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1","key":"18etb6"}],["path",{"d":"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4","key":"xoc0q4"}]]);

export const Wrench = createIcon("wrench", "Wrench", [["path",{"d":"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z","key":"1ngwbx"}]]);

export const X = createIcon("x", "X", [["path",{"d":"M18 6 6 18","key":"1bl5f8"}],["path",{"d":"m6 6 12 12","key":"d8bk6v"}]]);

export const Zap = createIcon("zap", "Zap", [["path",{"d":"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z","key":"1ozidm"}]]);
