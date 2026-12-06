"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export type ButtonAsButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonAsLinkProps = SharedButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    download?: boolean | string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-foreground border border-accent font-semibold hover:bg-[#d4f78a]",
  secondary:
    "bg-surface text-foreground border border-border hover:border-accent/70 hover:text-accent",
  ghost:
    "bg-transparent text-muted border border-transparent hover:border-border hover:text-foreground",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8.5 px-3.5 text-[11px] tracking-[0.12em]",
  md: "h-10 px-5 text-xs tracking-[0.12em]",
  lg: "h-11 px-6 text-xs sm:text-sm tracking-[0.12em]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2.5 rounded-[2px] font-mono uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-45";

/**
 * Reusable engineering-archive button and link-button primitive with Motion micro-interactions.
 */
export function Button(props: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const {
    className,
    variant = "primary",
    size = "md",
    fullWidth = false,
    children,
  } = props;

  const isDisabled = typeof props.href !== "string" && Boolean(props.disabled);

  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className,
  );

  const motionProps =
    prefersReducedMotion || isDisabled
      ? {}
      : {
          whileHover: { y: -2 },
          whileTap: { scale: 0.985 },
          transition: { type: "spring" as const, stiffness: 460, damping: 28 },
        };

  const wrapperClassName = cn(
    "inline-flex",
    fullWidth && "w-full sm:w-auto",
  );

  if (typeof props.href === "string") {
    const {
      href,
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      className: _className,
      children: _children,
      download,
      ...anchorProps
    } = props;

    const isInternalRoute =
      href.startsWith("/") && !href.endsWith(".pdf") && !download;

    if (isInternalRoute) {
      return (
        <motion.div className={wrapperClassName} {...motionProps}>
          <Link
            href={href}
            data-cursor="button"
            className={classes}
            {...anchorProps}
          >
            {children}
          </Link>
        </motion.div>
      );
    }

    return (
      <motion.div className={wrapperClassName} {...motionProps}>
        <a
          href={href}
          download={download}
          data-cursor="button"
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      </motion.div>
    );
  }

  const {
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    className: _className,
    children: _children,
    type = "button",
    ...buttonProps
  } = props;

  return (
    <motion.div className={wrapperClassName} {...motionProps}>
      <button
        type={type}
        data-cursor="button"
        className={classes}
        {...buttonProps}
      >
        {children}
      </button>
    </motion.div>
  );
}
