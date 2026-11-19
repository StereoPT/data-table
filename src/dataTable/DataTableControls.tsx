"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { DataTableFilter } from "@/dataTable/filters/DataTableFilter";
import type { Filters, Search } from "@/types/dataTable";
import type { Table } from "@tanstack/react-table";
import { X } from "lucide-react";
import { useRef } from "react";

interface DataTableFiltersProps<TData> {
  table: Table<TData>;
  search?: Search<TData>;
  filters?: Filters<TData>;
}

export const DataTableControls = <TData,>({
  table,
  search,
  filters,
}: DataTableFiltersProps<TData>) => {
  const value = table.getState().globalFilter ?? "";
  const setValue = table.setGlobalFilter;
  const inputRef = useRef<HTMLInputElement>(null);

  if (!filters && !search) return null;

  return (
    <div className="flex items-center gap-4 pb-4">
      {search && (
        <InputGroup className="max-w-sm">
          <InputGroupInput
            onChange={(event) => setValue(() => event.target.value)}
            placeholder={search?.placeholder}
            ref={inputRef}
            value={value}
          />
          {value && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                aria-label="Clear search"
                onClick={() => {
                  setValue(() => "");
                  inputRef.current?.focus();
                }}
                size="icon-xs"
              >
                <X />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      )}

      {filters?.map((filter) => {
        return (
          <DataTableFilter
            filter={filter}
            key={filter.column.toString()}
            table={table}
          />
        );
      })}
    </div>
  );
};
