import type { Dispatch, SetStateAction } from "react";
import type { WorkType } from "../api";

type RecordModalFormData = {
  date: string;
  workTypeId: string;
  volume: string;
  executorFullName: string;
};

interface RecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  editingRecord: boolean;
  workTypes: WorkType[];
  formData: RecordModalFormData;
  setFormData: Dispatch<SetStateAction<RecordModalFormData>>;
}

export const RecordModal = ({
  isOpen,
  onClose,
  onSubmit,
  editingRecord,
  workTypes,
  formData,
  setFormData,
}: RecordModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {editingRecord ? "Редактировать запись" : "Новая запись"}
          </h2>
          <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            Дата выполнения
            <input
              type="date"
              className="mt-1 block w-full rounded-lg border px-3 py-2"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Вид работ
            <select
              className="mt-1 block w-full rounded-lg border px-3 py-2"
              value={formData.workTypeId}
              onChange={(e) => setFormData({ ...formData, workTypeId: e.target.value })}
            >
              <option value="">Выберите вид работ</option>
              {workTypes.map((type) => (
                <option key={type.id} value={type.id.toString()}>
                  {type.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Объём
            <div className="mt-1 flex items-center gap-2">
              <input
                type="number"
                className="block w-full rounded-lg border px-3 py-2"
                value={formData.volume}
                onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
              />
              <span className="text-sm text-gray-500">
                {workTypes.find((t) => t.id.toString() === formData.workTypeId)?.unit || ""}
              </span>
            </div>
          </label>

          <label className="block text-sm font-medium text-gray-700">
            ФИО исполнителя
            <input
              type="text"
              className="mt-1 block w-full rounded-lg border px-3 py-2"
              placeholder="Иванов И.И."
              value={formData.executorFullName}
              onChange={(e) => setFormData({ ...formData, executorFullName: e.target.value })}
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};
