"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import useDeleteCartItems from "@/features/cart/hooks/useDeleteCartItems";
import { Trash2 } from "lucide-react";
import React from "react";

type DeleteItemsButtonProps = {
  selectedItemIds?: string[];
  selectedItems?: Set<string>;
  setSelectedItems?: React.Dispatch<React.SetStateAction<Set<string>>>;
};

export const DeleteItemsButton = ({
  selectedItemIds,
  selectedItems,
  setSelectedItems,
}: DeleteItemsButtonProps) => {
  const resolvedIds = React.useMemo(
    () => selectedItemIds ?? Array.from(selectedItems ?? []),
    [selectedItemIds, selectedItems]
  );

  const count = resolvedIds.length;
  const hasSelectedItems = count > 0;

  const { mutate, isPending } = useDeleteCartItems({
    setSelectedItems,
  });

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="ms-auto gap-1.5 text-sm text-muted-foreground hover:text-destructive"
          disabled={!hasSelectedItems || isPending}
        >
          <span>Delete</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete {count} {count === 1 ? "item" : "items"} from your cart?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {count === 1 ? "This product" : "These products"} will be removed
            from your cart immediately.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => mutate(resolvedIds)}
            disabled={isPending}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
