import type { ColumnDef } from "@tanstack/react-table";
import type { Employee } from "./type";

export const columns: ColumnDef<Employee>[] = [
  {
    accessorKey: "employeeNumber",
    header: "社員番号",
  },
  {
    accessorKey: "name",
    header: "氏名",
  },
  {
    accessorKey: "birthDate",
    header: "生年月日",
  },
  {
    accessorKey: "phone",
    header: "電話番号",
  },
  {
    accessorKey: "department",
    header: "部署",
  },
  {
    accessorKey: "position",
    header: "役職",
  },
  {
    accessorKey: "status",
    header: "ステータス",
  },
  {
    accessorKey: "created_at",
    header: "登録日時",
  },
  {
    accessorKey: "updated_at",
    header: "更新日時",
  },
];
