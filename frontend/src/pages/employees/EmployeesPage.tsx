import { columns } from "@/features/employees/columns";
import { DataTable } from "@/features/employees/DataTable";
import { mockEmployees } from "@/features/employees/mockData";
export default function EmployeesPage() {
  return (
    <div>
      <h1>従業員一覧</h1>
      <DataTable columns={columns} data={mockEmployees} />
    </div>
  );
}
