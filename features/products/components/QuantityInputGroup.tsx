"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import React from "react";
import useQuantityInputGroup from "../hooks/useQuantityInputGroup";

type QuantityInputGroupProps = {
  max: number;
  min?: number;
  initialValue?: number;
  className?: string;
  onQuantityChange?: (quantity: number, isOverMax: boolean) => void;
};

export default function QuantityInputGroup({
  min = 1,
  onQuantityChange,
  initialValue = 1,
  max,
  className,
}: QuantityInputGroupProps) {
  const {
    inputRef,
    isOverMax,
    inputValue,
    handleDecrement,
    handleIncrement,
    handleKeyDown,
    handleOnFocus,
    handleOnBlur,
    handleOnChange,
    isMaxReached,
    isMinReached,
  } = useQuantityInputGroup({
    min,
    max,
    initialValue,
    onQuantityChange,
  });

  return (
    <InputGroup
      className={cn(
        "size-auto overflow-hidden p-0 hover:border-input has-disabled:bg-transparent has-disabled:opacity-100 has-[[data-slot=input-group-control]:focus-visible]:border-input! has-[[data-slot=input-group-control]:focus-visible]:ring-0! dark:has-disabled:bg-input/30 dark:has-disabled:opacity-100",
        className
      )}
    >
      <InputGroupInput
        ref={inputRef}
        className="h-9 w-10 py-0 text-center"
        value={inputValue}
        id="quantityInput"
        onFocus={handleOnFocus}
        onChange={handleOnChange}
        onBlur={handleOnBlur}
        onKeyDown={handleKeyDown}
        aria-invalid={isOverMax}
        aria-describedby={isOverMax ? "quantity-error" : undefined}
      />
      <InputGroupAddon align="inline-start" className="p-0 has-[>button]:ml-0">
        <InputGroupButton
          aria-label="decrease quantity"
          title="decrease"
          onClick={handleDecrement}
          className="m-0! size-9 rounded-none border-0 px-0"
          disabled={isMinReached}
        >
          <Minus />
        </InputGroupButton>
      </InputGroupAddon>
      <InputGroupAddon align="inline-end" className="p-0 has-[>button]:mr-0">
        <InputGroupButton
          aria-label="increase quantity"
          title="increase"
          className="size-9 rounded-none border-0"
          onClick={handleIncrement}
          disabled={isMaxReached}
        >
          <Plus />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
