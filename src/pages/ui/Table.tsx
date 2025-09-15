import type {ColumnDef} from '@tanstack/react-table'
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    getFilteredRowModel
} from '@tanstack/react-table'

import { 
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../../components/ui/table'

const CustomTable = () => {
    type Payment = {
        id: string
        amount: number
        status: "pending" | "processing" | "success" | "failed"
        email: string
    }
      
    const data: Payment[] = [
        {
            id: "728ed52f",
            amount: 100,
            status: "pending",
            email: "m@example.com",
        },
        {
            id: "489e1d42",
            amount: 125,
            status: "processing",
            email: "example@gmail.com",
        },
        {
            id: "728ed52g",
            amount: 200,
            status: "success",
            email: "user@test.com",
        },
        {
            id: "489e1d43",
            amount: 75,
            status: "failed",
            email: "fail@example.com",
        },
        {
            id: "728ed52h",
            amount: 300,
            status: "pending",
            email: "pending@example.com",
        },
        {
            id: "489e1d44",
            amount: 150,
            status: "processing",
            email: "process@gmail.com",
        },
        {
            id: "728ed52i",
            amount: 250,
            status: "success",
            email: "success@test.com",
        },
        {
            id: "489e1d45",
            amount: 80,
            status: "failed",
            email: "error@example.com",
        },
        {
            id: "728ed52j",
            amount: 120,
            status: "pending",
            email: "wait@example.com",
        },
        {
            id: "489e1d46",
            amount: 175,
            status: "processing",
            email: "loading@gmail.com",
        },
        {
            id: "728ed52k",
            amount: 90,
            status: "success",
            email: "done@test.com",
        },
        {
            id: "489e1d47",
            amount: 220,
            status: "failed",
            email: "failed@example.com",
        },
    ]

    const columns: ColumnDef<Payment>[] = [
        {
            accessorKey: "filename",
            header: "File name",
        },
        {
            accessorKey: "size",
            header: "File Size",
        },
        {
            accessorKey: "uploadby",
            header: "Upload by",
        },
        {
          accessorKey:"action",
          header:"Action Key"
        }
    ]

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel()
    })

    return (
        <div className='rounded-md border h-full'>
            <Table>
                <TableHeader className='sticky top-0 bg-white z-10 border-b'>
                    {table.getHeaderGroups().map((headergroup) => (
                        <TableRow key={headergroup.id}>
                            {headergroup.headers.map((header) => (
                                <TableHead key={header.id} className='bg-gray-50 font-semibold'>
                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows.map((row) => (
                        <TableRow key={row.id} className='hover:bg-gray-50'>
                            {row.getVisibleCells().map((cell) => (
                                <TableCell key={cell.id}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default CustomTable;