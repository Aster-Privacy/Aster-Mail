//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { CategoryIconKey } from "@/data/category_catalog";

import {
  InboxIcon,
  TagIcon,
  UsersIcon,
  BellIcon,
  ChatBubbleLeftRightIcon,
  CreditCardIcon,
  PaperAirplaneIcon,
  ShoppingBagIcon,
  StarIcon,
  HeartIcon,
  BriefcaseIcon,
  HomeIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  MegaphoneIcon,
  NewspaperIcon,
  ReceiptPercentIcon,
  GiftIcon,
  FolderIcon,
  SparklesIcon,
} from "@/components/icons/theme_icons";

export const CATEGORY_ICON_MAP: Record<CategoryIconKey, typeof InboxIcon> = {
  inbox: InboxIcon,
  tag: TagIcon,
  users: UsersIcon,
  bell: BellIcon,
  chat: ChatBubbleLeftRightIcon,
  credit_card: CreditCardIcon,
  plane: PaperAirplaneIcon,
  shopping_bag: ShoppingBagIcon,
  star: StarIcon,
  heart: HeartIcon,
  briefcase: BriefcaseIcon,
  home: HomeIcon,
  globe: GlobeAltIcon,
  academic_cap: AcademicCapIcon,
  megaphone: MegaphoneIcon,
  newspaper: NewspaperIcon,
  receipt: ReceiptPercentIcon,
  gift: GiftIcon,
  folder: FolderIcon,
  sparkles: SparklesIcon,
};

import * as SolidIcons from "@heroicons/react/24/solid";
const FILLED_CATEGORY_ICON_MAP: Record<CategoryIconKey, typeof InboxIcon> = {
  inbox: SolidIcons.InboxIcon,
  tag: SolidIcons.TagIcon,
  users: SolidIcons.UsersIcon,
  bell: SolidIcons.BellIcon,
  chat: SolidIcons.ChatBubbleLeftRightIcon,
  credit_card: SolidIcons.CreditCardIcon,
  plane: SolidIcons.PaperAirplaneIcon,
  shopping_bag: SolidIcons.ShoppingBagIcon,
  star: SolidIcons.StarIcon,
  heart: SolidIcons.HeartIcon,
  briefcase: SolidIcons.BriefcaseIcon,
  home: SolidIcons.HomeIcon,
  globe: SolidIcons.GlobeAltIcon,
  academic_cap: SolidIcons.AcademicCapIcon,
  megaphone: SolidIcons.MegaphoneIcon,
  newspaper: SolidIcons.NewspaperIcon,
  receipt: SolidIcons.ReceiptPercentIcon,
  gift: SolidIcons.GiftIcon,
  folder: SolidIcons.FolderIcon,
  sparkles: SolidIcons.SparklesIcon,
};
export function category_icon(
  key: CategoryIconKey,
  filled = false,
): typeof InboxIcon {
  if (filled) return FILLED_CATEGORY_ICON_MAP[key] ?? SolidIcons.TagIcon;
  return CATEGORY_ICON_MAP[key] ?? TagIcon;
}
