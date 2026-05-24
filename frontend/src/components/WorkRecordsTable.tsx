import { Pencil, Trash2, ArrowUpDown } from "lucide-react";
import { format } from "date-fns";
import type { WorkRecord } from "../api";

interface WorkRecordsTableProps {
  records: WorkRecord[];
  sortOrder: "ASC" | "DESC";
  onSortToggle: () => void;
  onEdit: (record: WorkRecord) => void;
  onDelete: (id: number) => void;
}

export const WorkRecordsTable = ({
  records,
  sortOrder,
  onSortToggle,
  onEdit,
  onDelete,
}: WorkRecordsTableProps) => {
  return (
    <div className="overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              <button
                type="button"
                onClick={onSortToggle}
                className="inline-flex items-center gap-2 text-left text-sm font-semibold text-gray-700"
              >
                Дата <ArrowUpDown size={14} className={sortOrder === "ASC" ? "rotate-180" : ""} />
              </button>
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              Вид работ
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              Объём
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              Исполнитель
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              Действия
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {records.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-sm text-gray-500">
                Записей пока нет
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr key={record.id}>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {format(new Date(record.date), "dd.MM.yyyy")}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{record.workType.name}</td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {record.volume} {record.workType.unit}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{record.executorFullName}</td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(record)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(record.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
