import { Head, Link, useForm } from '@inertiajs/react';
import Layout from '../../Layout';

export default function Form({ note }) {
    const editing = Boolean(note);
    const { data, setData, post, put, processing, errors } = useForm({
        title: note?.title ?? '',
        body: note?.body ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        editing ? put(`/notes/${note.id}`) : post('/notes');
    };

    return (
        <Layout>
            <Head title={editing ? 'Edit Catatan' : 'Tambah Catatan'} />

            <h1 className="mb-4 text-xl font-semibold">{editing ? 'Edit Catatan' : 'Tambah Catatan'}</h1>

            <form onSubmit={submit} className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div>
                    <label className="mb-1 block text-sm font-medium">Judul</label>
                    <input
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-500 focus:outline-none"
                    />
                    {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Isi</label>
                    <textarea
                        rows={5}
                        value={data.body}
                        onChange={(e) => setData('body', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-500 focus:outline-none"
                    />
                    {errors.body && <p className="mt-1 text-sm text-red-600">{errors.body}</p>}
                </div>

                <div className="flex items-center gap-3">
                    <button
                        disabled={processing}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                    >
                        {editing ? 'Simpan Perubahan' : 'Simpan'}
                    </button>
                    <Link href="/notes" className="text-sm text-slate-500 hover:underline">
                        Batal
                    </Link>
                </div>
            </form>
        </Layout>
    );
}
