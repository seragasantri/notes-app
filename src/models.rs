use laravel::model::model;
use laravel::time::Timestamp;

/// Model `Note`, tabel `notes` (mirip Eloquent model di Laravel PHP).
#[model]
pub struct Note {
    pub id: i64,
    pub title: String,
    pub body: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
