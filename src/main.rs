use std::process::ExitCode;

use laravel::inertia;
use laravel::prelude::*;

mod http;
mod models;
mod routes;

fn main() -> ExitCode {
    Application::configure()
        .with_migrations(laravel::db::migrations!("database/migrations"))
        .with_routing(|routing, _| {
            routing.web(routes::web);
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(http::middleware::HandleInertiaRequests));
            });
        })
        .run()
}
