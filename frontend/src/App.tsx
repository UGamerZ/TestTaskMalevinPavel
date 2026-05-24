import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { workRecordsApi, workTypesApi } from "./api";
import type { WorkRecord, WorkType } from "./api";
import { format } from "date-fns";
import { WorkRecordsTable } from "./components/WorkRecordsTable";
import { RecordModal } from "./components/RecordModal";

export default function App() {
  const [records, setRecords] = useState<WorkRecord[]>([]);
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [sortOrder, setSortOrder] = useState<"ASC" | "DESC">("DESC");
  const [isOpen, setIsOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<WorkRecord | null>(null);
  
  const [formData, setFormData] = useState({
    date: format(new Date(), "yyyy-MM-dd"),
    workTypeId: "",
    volume: "",
    executorFullName: "",
  });

  const fetchData = async () => {
    try {
      const [recRes, typesRes] = await Promise.all([
        workRecordsApi.getAll(sortOrder),
        workTypesApi.getAll(),
      ]);
      setRecords(recRes.data);
      setWorkTypes(typesRes.data);
    } catch (error) {
      console.error("Failed to fetch data", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [sortOrder]);

  const handleSubmit = async () => {
    if (!formData.workTypeId || !formData.volume || !formData.executorFullName) {
      alert("Пожалуйста, заполните все поля");
      return;
    }

    try {
      const payload = {
        ...formData,
        volume: parseFloat(formData.volume),
        workTypeId: parseInt(formData.workTypeId),
      };

      if (editingRecord) {
        await workRecordsApi.update(editingRecord.id, payload);
      } else {
        await workRecordsApi.create(payload);
      }
      setIsOpen(false);
      fetchData();
      resetForm();
    } catch (error) {
      alert("Ошибка при сохранении");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Вы уверены, что хотите удалить эту запись?")) {
      try {
        await workRecordsApi.delete(id);
        fetchData();
      } catch (error) {
        alert("Ошибка при удалении");
      }
    }
  };

  const handleEdit = (record: WorkRecord) => {
    setEditingRecord(record);
    setFormData({
      date: record.date,
      workTypeId: record.workType.id.toString(),
      volume: record.volume.toString(),
      executorFullName: record.executorFullName,
    });
    setIsOpen(true);
  };

  const resetForm = () => {
    setEditingRecord(null);
    setFormData({
      date: format(new Date(), "yyyy-MM-dd"),
      workTypeId: "",
      volume: "",
      executorFullName: "",
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Журнал строительных работ</h1>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setIsOpen(true);
          }}
          className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-white shadow-md transition hover:bg-blue-700"
        >
          <Plus size={18} className="mr-2" />
          Добавить запись
        </button>
      </div>

      <section className="overflow-hidden rounded-3xl bg-white shadow-lg">
        <WorkRecordsTable 
          records={records}
          sortOrder={sortOrder}
          onSortToggle={() => setSortOrder(prev => prev === "ASC" ? "DESC" : "ASC")}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>

      <RecordModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
        editingRecord={!!editingRecord}
        workTypes={workTypes}
        formData={formData}
        setFormData={setFormData}
      />
    </div>
  );
}
