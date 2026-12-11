"use client";

import {
  Award,
  Bot,
  Boxes,
  Briefcase,
  CalendarDays,
  Car,
  ChartNoAxesColumn,
  CodeXml,
  Dumbbell,
  FileText,
  Funnel,
  Globe,
  Handshake,
  HeartHandshake,
  Languages,
  Layers,
  LayoutTemplate,
  Mail,
  Map,
  Megaphone,
  MessageCircle,
  Package,
  PenLine,
  Percent,
  PersonWheelchairMobility,
  Plug,
  RefreshCw,
  Rocket,
  Scale,
  Scissors,
  Search,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Split,
  SquarePen,
  Stethoscope,
  Store,
  Tag,
  Truck,
  Users,
  Wallet,
  Wrench,
  Zap,
  type IconComponent,
} from "@/components/icons";

export const namedIconComponents = {
  layout: LayoutTemplate,
  globe: Globe,
  cart: ShoppingCart,
  boxes: Boxes,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  scissors: Scissors,
  briefcase: Briefcase,
  store: Store,
  car: Car,
  rocket: Rocket,
  handshake: Handshake,
  message: MessageCircle,
  calendar: CalendarDays,
  pen: PenLine,
  smartphone: Smartphone,
  search: Search,
  chart: ChartNoAxesColumn,
  split: Split,
  file: FileText,
  edit: SquarePen,
  languages: Languages,
  plug: Plug,
  accessibility: PersonWheelchairMobility,
  map: Map,
  tag: Tag,
  wallet: Wallet,
  truck: Truck,
  package: Package,
  percent: Percent,
  refresh: RefreshCw,
  wrench: Wrench,
  users: Users,
  bot: Bot,
  zap: Zap,
  mail: Mail,
  filter: Funnel,
  layers: Layers,
  code: CodeXml,
  award: Award,
  heart: HeartHandshake,
  dumbbell: Dumbbell,
  scale: Scale,
  megaphone: Megaphone,
} satisfies Record<string, IconComponent>;

export type NamedIconName = keyof typeof namedIconComponents;

/** Mesmo mapa, indexável por qualquer texto (nomes desconhecidos caem em `Sparkles`). */
const iconsByName: Partial<Record<string, IconComponent>> = namedIconComponents;

export type NamedIconProps = {
  name: string;
  className?: string;
  strokeWidth?: number;
};

export function NamedIcon({ name, className = "h-5 w-5", strokeWidth = 1.5 }: NamedIconProps) {
  const Icon = iconsByName[name] ?? Sparkles;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}
