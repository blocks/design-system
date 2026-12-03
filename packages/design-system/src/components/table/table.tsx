// From johno/fundfolio@a3bca6a2 packages/design-system/src/server/table.tsx,
// moved onto the escape hatches and the --ds-* tokens.
import { clsx } from "../../shared/clsx.js";
import { Box, type BoxProps } from "../box/box.js";
import styles from "./table.module.css";

export type TableProps = BoxProps<"table">;
export type TableContainerProps = BoxProps<"div">;
export type TableHeaderProps = BoxProps<"thead">;
export type TableBodyProps = BoxProps<"tbody">;
export type TableRowProps = BoxProps<"tr">;
export type TableHeadProps = BoxProps<"th">;
export type TableCellProps = BoxProps<"td">;

/** A data table. Put a native `<caption>` first to name it. */
export function Table({ dangerouslySetClassName, ...props }: TableProps) {
  return <Box as="table" {...props} dangerouslySetClassName={clsx(styles.table, dangerouslySetClassName)} />;
}

/**
 * Lets a wide table scroll sideways inside itself on a narrow screen. Give it
 * `tabIndex={0}`, `role="region"` and a label so keyboard users can scroll it.
 */
export function TableContainer({ dangerouslySetClassName, ...props }: TableContainerProps) {
  return <Box {...props} dangerouslySetClassName={clsx(styles.container, dangerouslySetClassName)} />;
}

/** The header row group, a `<thead>`. */
export function TableHeader({ dangerouslySetClassName, ...props }: TableHeaderProps) {
  return <Box as="thead" {...props} dangerouslySetClassName={clsx(styles.header, dangerouslySetClassName)} />;
}

/** The body row group, a `<tbody>`. */
export function TableBody({ dangerouslySetClassName, ...props }: TableBodyProps) {
  return <Box as="tbody" {...props} dangerouslySetClassName={clsx(styles.body, dangerouslySetClassName)} />;
}

/** A row, a `<tr>`. */
export function TableRow({ dangerouslySetClassName, ...props }: TableRowProps) {
  return <Box as="tr" {...props} dangerouslySetClassName={clsx(styles.row, dangerouslySetClassName)} />;
}

/**
 * A header cell, a `<th>`. Set `scope="col"` or `scope="row"`. Left-aligned
 * by default; `textAlign="right"` lines a header up with numeric cells.
 */
export function TableHead({ textAlign = "left", dangerouslySetClassName, ...props }: TableHeadProps) {
  return (
    <Box as="th" textAlign={textAlign} {...props} dangerouslySetClassName={clsx(styles.head, dangerouslySetClassName)} />
  );
}

/** A data cell, a `<td>`. */
export function TableCell({ dangerouslySetClassName, ...props }: TableCellProps) {
  return <Box as="td" {...props} dangerouslySetClassName={clsx(styles.cell, dangerouslySetClassName)} />;
}
