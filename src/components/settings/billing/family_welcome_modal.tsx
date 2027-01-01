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
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

import { BenefitItem } from "@/components/common/benefit_item";
import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { format_bytes } from "@/lib/utils";
import { use_should_reduce_motion } from "@/provider";
import { use_translation } from "@/lib/i18n/context";
import { default_signup_domain } from "@/lib/mail_domains";

interface FamilyWelcomeModalProps {
  is_open: boolean;
  on_close: () => void;
  plan_name: string;
  max_members: number;
  storage_pool_bytes: number;
  on_go_to_family: () => void;
}

const STEPS = [
  {
    title: "settings.fam_welcome_step1_title",
    description: "settings.fam_welcome_step1_desc",
    points: [
      "settings.fam_welcome_step1_point1",
      "settings.fam_welcome_step1_point2",
      "settings.fam_welcome_step1_point3",
    ],
  },
  {
    title: "settings.fam_welcome_step2_title",
    description: "settings.fam_welcome_step2_desc",
    points: [
      "settings.fam_welcome_step2_point1",
      "settings.fam_welcome_step2_point2",
      "settings.fam_welcome_step2_point3",
    ],
  },
  {
    title: "settings.fam_welcome_step3_title",
    description: "settings.fam_welcome_step3_desc",
    points: [
      "settings.fam_welcome_step3_point1",
      "settings.fam_welcome_step3_point2",
      "settings.fam_welcome_step3_point3",
    ],
  },
] as const;

export function FamilyWelcomeModal({
  is_open,
  on_close,
  plan_name,
  max_members,
  storage_pool_bytes,
  on_go_to_family,
}: FamilyWelcomeModalProps) {
  const [step, set_step] = useState(0);
  const [dir, set_dir] = useState(1);
  const reduce_motion = use_should_reduce_motion();
  const { t } = use_translation();
  const current = STEPS[step];
  const is_last = step === STEPS.length - 1;

  const handle_close = () => {
    set_step(0);
    on_close();
  };

  const go = (next: number) => {
    set_dir(next > step ? 1 : -1);
    set_step(next);
  };

  const handle_next = () => {
    if (is_last) {
      handle_close();
      on_go_to_family();
    } else go(step + 1);
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce_motion ? 0 : d * 20 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce_motion ? 0 : d * -20 }),
  };

  return (
    <Modal
      close_on_overlay={false}
      is_open={is_open}
      on_close={handle_close}
      size="lg"
    >
      <ModalHeader>
        <ModalTitle>{t(current.title)}</ModalTitle>
        <ModalDescription>{t(current.description)}</ModalDescription>
      </ModalHeader>
      <ModalBody className="overflow-x-hidden">
        <AnimatePresence custom={dir} mode="wait">
          <motion.div
            key={step}
            animate="center"
            className="pb-5"
            custom={dir}
            exit="exit"
            initial="enter"
            transition={{
              duration: reduce_motion ? 0 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            variants={variants}
          >
            <p className="mb-4 text-[13px] text-txt-muted">
              <span className="font-medium text-txt-primary">{plan_name}</span>
              {", "}
              {t("settings.fam_welcome_summary", {
                count: max_members,
                storage: format_bytes(storage_pool_bytes),
              })}
            </p>

            <ul className="space-y-3">
              {current.points.map((point) => (
                <BenefitItem
                  key={point}
                  text={t(point, { domain: default_signup_domain() })}
                />
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-2 pb-2">
          {STEPS.map((s, i) => (
            <button
              key={i}
              aria-label={t("settings.fam_welcome_step_aria", {
                number: i + 1,
                title: t(s.title),
              })}
              className={`rounded-full transition-all duration-300 ${
                i === step
                  ? "w-6 h-2 bg-[var(--accent-color)]"
                  : i < step
                    ? "w-1.5 h-2 bg-[var(--accent-color)] opacity-40"
                    : "w-1.5 h-2 bg-[color-mix(in_srgb,var(--text-primary)_24%,transparent)]"
              }`}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </ModalBody>
      <ModalFooter>
        <Button className="me-auto" variant="outline" onClick={handle_close}>
          {t("common.skip")}
        </Button>
        {step > 0 && (
          <Button variant="outline" onClick={() => go(step - 1)}>
            {t("common.back")}
          </Button>
        )}
        <Button variant="depth" onClick={handle_next}>
          {is_last ? (
            <>
              {t("settings.fam_welcome_setup")}
              <ArrowRightIcon className="w-4 h-4 rtl:-scale-x-100" />
            </>
          ) : (
            t("common.next")
          )}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
