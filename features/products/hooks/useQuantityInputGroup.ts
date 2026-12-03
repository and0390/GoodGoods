"use client";

import React from "react";

export default function useQuantityInputGroup({
  min,
  max,
  initialValue,
  onQuantityChange,
}: {
  min: number;
  max: number;
  initialValue: number;
  onQuantityChange?: (quantity: number, isOverMax: boolean) => void;
}) {
  const [inputValue, setInputValue] = React.useState<string>(
    initialValue.toString()
  );
  const [quantityState, setQuantityState] = React.useState({
    quantity: initialValue,
    isOverMax: false,
  });

  const currentQuantity = Number(inputValue);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const prevInitialValueRef = React.useRef<number>(initialValue);
  const pendingExternalValueRef = React.useRef<number | null>(null);
  const hasUserEditedWhileFocusedRef = React.useRef<boolean>(false);

  const isMinReached = currentQuantity <= min;
  const isMaxReached = currentQuantity >= max;

  React.useEffect(() => {
    if (prevInitialValueRef.current === initialValue) return;
    prevInitialValueRef.current = initialValue;

    const isInputFocused =
      typeof document !== "undefined" &&
      inputRef.current !== null &&
      document.activeElement === inputRef.current;

    if (isInputFocused) {
      pendingExternalValueRef.current = initialValue;
      return;
    }

    pendingExternalValueRef.current = null;
    setInputValue(initialValue.toString());
    setQuantityState({ quantity: initialValue, isOverMax: false });
  }, [initialValue]);

  const triggerChange = (value: number) => {
    const clampedValue = Math.max(min, Math.min(max, value));
    const nextIsOverMax = value > max;
    setInputValue(clampedValue.toString());
    setQuantityState({ quantity: clampedValue, isOverMax: nextIsOverMax });
    onQuantityChange?.(clampedValue, nextIsOverMax);
  };

  const handleOnFocus = () => {
    hasUserEditedWhileFocusedRef.current = false;
  };

  const handleOnChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
  ) => {
    const value = e.target.value;
    const numericValue = value.replace(/\D/g, "");
    hasUserEditedWhileFocusedRef.current = true;
    setInputValue(numericValue);
  };

  const handleOnBlur = () => {
    if (
      pendingExternalValueRef.current !== null &&
      !hasUserEditedWhileFocusedRef.current
    ) {
      const syncedValue = pendingExternalValueRef.current;
      pendingExternalValueRef.current = null;
      setInputValue(syncedValue.toString());
      setQuantityState({ quantity: syncedValue, isOverMax: false });
      return;
    }

    pendingExternalValueRef.current = null;

    if (
      !hasUserEditedWhileFocusedRef.current &&
      inputValue !== "" &&
      currentQuantity === quantityState.quantity &&
      currentQuantity >= min &&
      currentQuantity <= max
    ) {
      return;
    }

    triggerChange(inputValue === "" ? min : currentQuantity);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      inputRef.current?.blur();
    }
  };

  const handleIncrement = () => {
    pendingExternalValueRef.current = null;
    if (currentQuantity < max) triggerChange(currentQuantity + 1);
  };

  const handleDecrement = () => {
    pendingExternalValueRef.current = null;
    if (currentQuantity > min) triggerChange(currentQuantity - 1);
  };

  return {
    inputValue,
    inputRef,
    isMinReached,
    isMaxReached,
    handleOnFocus,
    handleOnBlur,
    handleOnChange,
    handleIncrement,
    handleDecrement,
    handleKeyDown,
    ...quantityState,
  };
}
