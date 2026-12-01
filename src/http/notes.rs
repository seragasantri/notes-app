use laravel::http::Redirect;
use laravel::inertia::{self, Page, props};
use laravel::validation::{Valid, Validate};
use serde::Deserialize;

use crate::models::Note;

/// Input form, lengkap dengan aturan validasi (mirip FormRequest).
#[derive(Deserialize, Validate)]
#[validate(anyone)]
pub struct NoteInput {
    #[validate(
        required.message("Judul wajib diisi."),
        max_length(255).message("Judul maksimal 255 karakter."),
    )]
    pub title: String,
    #[validate(max_length(5000).message("Isi maksimal 5000 karakter."))]
    pub body: Option<String>,
}

/// GET /notes
pub async fn index() -> laravel::Result<Page> {
    let notes: Vec<Note> = Note::query().latest(Note::id).get().await?;

    Ok(inertia::render("Notes/Index", props! { notes }))
}

/// GET /notes/create
pub async fn create() -> Page {
    inertia::render("Notes/Form", props! { "note" => None::<Note> })
}

/// POST /notes
pub async fn store(Valid(input): Valid<NoteInput>) -> laravel::Result<Redirect> {
    Note::create().title(input.title).body(input.body).await?;

    Ok(Redirect::to("/notes").with("status", "Catatan berhasil dibuat."))
}

/// GET /notes/{note}/edit — `note` otomatis dicari dari URL (route model binding).
pub async fn edit(note: Note) -> Page {
    inertia::render("Notes/Form", props! { note })
}

/// PUT /notes/{note}
pub async fn update(mut note: Note, Valid(input): Valid<NoteInput>) -> laravel::Result<Redirect> {
    note.update().title(input.title).body(input.body).await?;

    Ok(Redirect::to("/notes").with("status", "Catatan berhasil diperbarui."))
}

/// DELETE /notes/{note}
pub async fn destroy(note: Note) -> laravel::Result<Redirect> {
    note.delete().await?;

    Ok(Redirect::to("/notes").with("status", "Catatan berhasil dihapus."))
}
