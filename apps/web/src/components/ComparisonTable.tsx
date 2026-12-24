import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props {
  columns: string[];
  /** The first cell of each row is its name. */
  rows: string[][];
}

export function ComparisonTable({ columns, rows }: Props) {
  return (
    <Table className="table-fixed">
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column} scope="col">
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([name, ...cells]) => (
          <TableRow key={name}>
            <TableHead scope="row">{name}</TableHead>
            {cells.map((cell, i) => (
              <TableCell key={columns[i + 1]}>{cell}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
