import { Head, Link, router } from '@inertiajs/react';
import Layout from '../../Layout';

export default function Index({ notes }) {
    const destroy = (note) => {
        if (confirm(`Hapus catatan "${note.title}"?`)) {
            router.delete(`/notes/${note.id}`);
        }
    };

    return (
        <Layout>
            <Head title="Daftar Catatan" />

            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-xl font-semibold">Daftar Catatan</h1>
                <Link
                    href="/notes/create"
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                    + Tambah
                </Link>
            </div>

            {notes.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500">
                    Belum ada catatan.
                </p>
            ) : (
                <ul className="space-y-3">
                    {notes.map((note) => (
                        <li key={note.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h2 className="font-semibold">{note.title}</h2>
                                    {note.body && (
                                        <p className="mt-1 whitespace-pre-line text-sm text-slate-600">{note.body}</p>
                                    )}
                                </div>
                                <div className="flex shrink-0 gap-2 text-sm">
                                    <Link href={`/notes/${note.id}/edit`} className="text-blue-600 hover:underline">
                                        Edit
                                    </Link>
                                    <button onClick={() => destroy(note)} className="text-red-600 hover:underline">
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </Layout>
    );
}
