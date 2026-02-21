import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import type { DataTablePageEvent } from "primereact/datatable";
import { Column } from "primereact/column";

interface FetchData {
  data: PageData[];
  pagination: {
    total: number;
    current_page: number;
  };
}

interface PageData {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

function Data() {
  const [pageData, setPageData] = useState<PageData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  const [selectedSet, setSelectedSet] = useState<Set<number>>(new Set());

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  async function fetchData() {
    setLoading(true);
    const res = await fetch(
      `https://api.artic.edu/api/v1/artworks?page=${currentPage}`
    );
    const data: FetchData = await res.json();

    setPageData(data.data);
    setTotalRecords(data.pagination.total);
    setLoading(false);
  }

  function onPageChange(e: DataTablePageEvent) {
    setCurrentPage(Number(e.page) + 1);
  }

  const selectedRows = pageData.filter((row) =>
    selectedSet.has(row.id)
  );

  function onSelectionChange(e: { value: PageData[] }) {
    const updated = new Set(selectedSet);
    pageData.forEach((row) => updated.delete(row.id));
    const yo = e.value;
    yo.forEach((row) => updated.add(row.id));

    setSelectedSet(updated);
  }

  return (
    <div style={{ padding: "2rem" }}>
      <DataTable
        value={pageData}
        lazy
        paginator
        rows={12}
        totalRecords={totalRecords}
        loading={loading}
        onPage={onPageChange}
        dataKey="id"
        selection={selectedRows}
        onSelectionChange={onSelectionChange}
        selectionMode="multiple"
        stripedRows
        showGridlines
      >
        <Column selectionMode="multiple" style={{ width: "3rem" }} />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Place" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start" />
        <Column field="date_end" header="End" />
      </DataTable>
    </div>
  );
}

export default Data;