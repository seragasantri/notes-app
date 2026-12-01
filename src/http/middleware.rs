use laravel::http::Request;
use laravel::inertia::{self, Props, props};

/// Sama seperti `HandleInertiaRequests` di Laravel PHP:
/// data di sini dibagikan ke semua halaman React.
pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let session = request.session()?;

        Ok(props! {
            "appName" => laravel::config().app.name.clone(),
            "status" => session.get::<String>("status"),
        })
    }
}
