"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { getDocuments } from "../action";
import { useParams, useRouter } from "next/navigation";
import { set } from "date-fns";

export default function document() {
   const [documents,setDocuments] = useState<any[]>([]);
   const [total, setTotal] = useState(0);
   const {id} = useParams();
   const [page, setPage] = useState(1);
   const pageSize = 10;
   const router = useRouter();

   useEffect(() => {
        (async () => {
             const {documents, total} = await getDocuments(id as string,page, pageSize);
              setDocuments(documents);
              setTotal(total);
           })();

   }, [id]);

   const deleteFile = async (documentId: string) => {
      const res = await fetch(`/api/document`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: documentId.toString() }),
    });
        if (res.ok) {
         router.push(`/adminDashboard/products/documents/${id}`);
         window.location.reload(); 
        } else {
        const err = await res.json();
        alert(err.error || 'Failed to delete document');
        }
   }

    return(
        <main className="container mx-auto p-4 m-10">
             <div className="p-8">
             <div className="flex justify-between mb-4">
                <Link
                href={`/adminDashboard/products/documents/new/${id}`}
                className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                + ایجاد کاتالوگ جدید
                </Link>
            </div>

            <table className="w-full border shadow" >
                <thead className="bg-gray-100">
                <tr style={{display:'flext',justifyContent:'center',textAlign:'center'}}>
                    <th className=" p-2">عنوان</th>
                    <th className="p-2">دانلود</th>
                    <th className="p-2">حذف</th>
                </tr>
                </thead>
                <tbody>
                {documents.map((d: any) => (
                    <tr key={d.id} className="border-t text-center">
                    <td className="p-2">{d.title || '-'}</td>
                    <td className="p-2">
                        <Link
                        href={`/images/document/${d.file}`}
                        className="text-blue-500 underline"
                        >
                        دانلود
                        </Link>
                    </td>
                    <td>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                const confirmed = window.confirm("آیا مطمئین هستید میخواهید حذف کنید؟");
                                if (confirmed) {
                                deleteFile(d.id);
                                }
                            }}
                            className="bg-red-500 m-1 text-white px-4 py-2 rounded"
                            >
                            حذف
                       </button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-center mt-4 gap-2">
                {Array.from({ length: Math.ceil(total / pageSize) }, (_, i) => (
                <button
                    key={i}
                    className={`px-3 py-1 rounded ${
                    page === i + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'
                    }`}
                    onClick={() => setPage(i + 1)}
                >
                    {i + 1}
                </button>
                ))}
            </div>
            </div>
        </main>
    )


}