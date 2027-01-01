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
import { createContext, forwardRef, useContext } from "react";
import * as Outline from "@heroicons/react/24/outline";
import * as Solid from "@heroicons/react/24/solid";

export const FilledIconsContext = createContext(false);

function themed_icon(
  name: keyof typeof Outline & keyof typeof Solid,
): typeof Outline.InboxIcon {
  return forwardRef<
    SVGSVGElement,
    React.ComponentPropsWithoutRef<typeof Outline.InboxIcon>
  >(function ThemedIcon(props, ref) {
    const filled = useContext(FilledIconsContext);
    const Icon = filled ? Solid[name] : Outline[name];
    return <Icon {...props} ref={ref} />;
  });
}

export const AcademicCapIcon = themed_icon("AcademicCapIcon");
export const AdjustmentsHorizontalIcon = themed_icon(
  "AdjustmentsHorizontalIcon",
);
export const ArchiveBoxIcon = themed_icon("ArchiveBoxIcon");
export const ArrowDownTrayIcon = themed_icon("ArrowDownTrayIcon");
export const ArrowLeftIcon = themed_icon("ArrowLeftIcon");
export const ArrowPathIcon = themed_icon("ArrowPathIcon");
export const ArrowRightIcon = themed_icon("ArrowRightIcon");
export const ArrowRightStartOnRectangleIcon = themed_icon(
  "ArrowRightStartOnRectangleIcon",
);
export const ArrowsRightLeftIcon = themed_icon("ArrowsRightLeftIcon");
export const ArrowsUpDownIcon = themed_icon("ArrowsUpDownIcon");
export const ArrowTopRightOnSquareIcon = themed_icon(
  "ArrowTopRightOnSquareIcon",
);
export const ArrowUpTrayIcon = themed_icon("ArrowUpTrayIcon");
export const ArrowUturnLeftIcon = themed_icon("ArrowUturnLeftIcon");
export const AtSymbolIcon = themed_icon("AtSymbolIcon");
export const BanknotesIcon = themed_icon("BanknotesIcon");
export const BeakerIcon = themed_icon("BeakerIcon");
export const BellAlertIcon = themed_icon("BellAlertIcon");
export const BellIcon = themed_icon("BellIcon");
export const BellSnoozeIcon = themed_icon("BellSnoozeIcon");
export const BoltIcon = themed_icon("BoltIcon");
export const BookOpenIcon = themed_icon("BookOpenIcon");
export const BriefcaseIcon = themed_icon("BriefcaseIcon");
export const BuildingOffice2Icon = themed_icon("BuildingOffice2Icon");
export const CalendarDaysIcon = themed_icon("CalendarDaysIcon");
export const ChatBubbleBottomCenterTextIcon = themed_icon(
  "ChatBubbleBottomCenterTextIcon",
);
export const ChatBubbleLeftRightIcon = themed_icon("ChatBubbleLeftRightIcon");
export const CheckCircleIcon = themed_icon("CheckCircleIcon");
export const CheckIcon = themed_icon("CheckIcon");
export const ChevronDownIcon = themed_icon("ChevronDownIcon");
export const ChevronRightIcon = themed_icon("ChevronRightIcon");
export const CircleStackIcon = themed_icon("CircleStackIcon");
export const ClipboardDocumentIcon = themed_icon("ClipboardDocumentIcon");
export const ClockIcon = themed_icon("ClockIcon");
export const Cog6ToothIcon = themed_icon("Cog6ToothIcon");
export const CreditCardIcon = themed_icon("CreditCardIcon");
export const CurrencyDollarIcon = themed_icon("CurrencyDollarIcon");
export const DocumentDuplicateIcon = themed_icon("DocumentDuplicateIcon");
export const DocumentTextIcon = themed_icon("DocumentTextIcon");
export const EllipsisHorizontalIcon = themed_icon("EllipsisHorizontalIcon");
export const EnvelopeIcon = themed_icon("EnvelopeIcon");
export const EnvelopeOpenIcon = themed_icon("EnvelopeOpenIcon");
export const ExclamationTriangleIcon = themed_icon("ExclamationTriangleIcon");
export const EyeSlashIcon = themed_icon("EyeSlashIcon");
export const FaceSmileIcon = themed_icon("FaceSmileIcon");
export const FolderIcon = themed_icon("FolderIcon");
export const GiftIcon = themed_icon("GiftIcon");
export const GlobeAltIcon = themed_icon("GlobeAltIcon");
export const HandThumbDownIcon = themed_icon("HandThumbDownIcon");
export const HandThumbUpIcon = themed_icon("HandThumbUpIcon");
export const HeartIcon = themed_icon("HeartIcon");
export const HomeIcon = themed_icon("HomeIcon");
export const InboxArrowDownIcon = themed_icon("InboxArrowDownIcon");
export const InboxIcon = themed_icon("InboxIcon");
export const InboxStackIcon = themed_icon("InboxStackIcon");
export const InformationCircleIcon = themed_icon("InformationCircleIcon");
export const KeyIcon = themed_icon("KeyIcon");
export const LifebuoyIcon = themed_icon("LifebuoyIcon");
export const LightBulbIcon = themed_icon("LightBulbIcon");
export const ListBulletIcon = themed_icon("ListBulletIcon");
export const LockClosedIcon = themed_icon("LockClosedIcon");
export const MagnifyingGlassIcon = themed_icon("MagnifyingGlassIcon");
export const MapPinIcon = themed_icon("MapPinIcon");
export const MegaphoneIcon = themed_icon("MegaphoneIcon");
export const MoonIcon = themed_icon("MoonIcon");
export const NewspaperIcon = themed_icon("NewspaperIcon");
export const NoSymbolIcon = themed_icon("NoSymbolIcon");
export const PaintBrushIcon = themed_icon("PaintBrushIcon");
export const PaperAirplaneIcon = themed_icon("PaperAirplaneIcon");
export const PencilSquareIcon = themed_icon("PencilSquareIcon");
export const PlusIcon = themed_icon("PlusIcon");
export const QrCodeIcon = themed_icon("QrCodeIcon");
export const ReceiptPercentIcon = themed_icon("ReceiptPercentIcon");
export const ServerStackIcon = themed_icon("ServerStackIcon");
export const ShareIcon = themed_icon("ShareIcon");
export const ShieldCheckIcon = themed_icon("ShieldCheckIcon");
export const ShoppingBagIcon = themed_icon("ShoppingBagIcon");
export const ShoppingCartIcon = themed_icon("ShoppingCartIcon");
export const SparklesIcon = themed_icon("SparklesIcon");
export const SpeakerWaveIcon = themed_icon("SpeakerWaveIcon");
export const Squares2X2Icon = themed_icon("Squares2X2Icon");
export const StarIcon = themed_icon("StarIcon");
export const SwatchIcon = themed_icon("SwatchIcon");
export const TableCellsIcon = themed_icon("TableCellsIcon");
export const TagIcon = themed_icon("TagIcon");
export const TrashIcon = themed_icon("TrashIcon");
export const TrophyIcon = themed_icon("TrophyIcon");
export const UserGroupIcon = themed_icon("UserGroupIcon");
export const UserIcon = themed_icon("UserIcon");
export const UserPlusIcon = themed_icon("UserPlusIcon");
export const UsersIcon = themed_icon("UsersIcon");
export const XMarkIcon = themed_icon("XMarkIcon");
